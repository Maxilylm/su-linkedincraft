import { NextRequest } from "next/server";

interface GenerateRequest {
  purpose: string;
  senderName: string;
  senderRole: string;
  offering: string;
  company: string;
  targetName: string;
  targetRole: string;
  targetCompany: string;
  targetSummary: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();

    const {
      purpose,
      senderName,
      senderRole,
      offering,
      company,
      targetName,
      targetRole,
      targetCompany,
      targetSummary,
    } = body;

    if (!purpose || !senderName || !offering) {
      return Response.json(
        { error: "Missing required fields: purpose, senderName, offering" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "GROQ_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const systemPrompt = `You are an expert LinkedIn outreach copywriter who has studied thousands of high-performing LinkedIn messages. You write messages that feel genuine, personalized, and non-spammy. You understand LinkedIn's culture of professional networking.

Rules:
- Never use clickbait or manipulative language
- Sound human, not robotic
- Personalize based on available target info
- Keep messages concise and scannable
- Include a clear but soft call-to-action
- Vary tone across the 5 variants as specified`;

    const userPrompt = `Generate 5 LinkedIn outreach message variants for the following scenario:

**Purpose:** ${purpose}
**Sender:** ${senderName}${senderRole ? `, ${senderRole}` : ""}${company ? ` at ${company}` : ""}
**Offering:** ${offering}
**Target:** ${targetName || "the recipient"}${targetRole ? `, ${targetRole}` : ""}${targetCompany ? ` at ${targetCompany}` : ""}
${targetSummary ? `**Target's LinkedIn Summary:** ${targetSummary}` : ""}

Return ONLY valid JSON (no markdown, no code fences) in this exact format:
{
  "messages": [
    {
      "type": "Connection Request",
      "tone": "warm",
      "subject": null,
      "body": "...",
      "charCount": 0,
      "tip": "Connection requests have a 300-character limit. Keep it brief and personal. Acceptance rates are 30-40% higher when personalized."
    },
    {
      "type": "First DM",
      "tone": "casual",
      "subject": null,
      "body": "...",
      "charCount": 0,
      "tip": "Send within 24h of connection acceptance. Short messages (under 100 words) get 2x more replies than long ones."
    },
    {
      "type": "Professional Follow-up",
      "tone": "professional",
      "subject": null,
      "body": "...",
      "charCount": 0,
      "tip": "Wait 3-5 days after your first message. Add value (share an article, insight, or resource) rather than just bumping."
    },
    {
      "type": "InMail",
      "tone": "professional",
      "subject": "A compelling subject line here",
      "body": "...",
      "charCount": 0,
      "tip": "InMails with subject lines under 5 words get 25% higher open rates. Best sent Tuesday-Thursday, 8-10am target's timezone."
    },
    {
      "type": "Engagement Comment",
      "tone": "casual",
      "subject": null,
      "body": "...",
      "charCount": 0,
      "tip": "Comment on their recent posts before reaching out. Thoughtful comments (3+ sentences) build familiarity and increase response rates by 40%."
    }
  ]
}

IMPORTANT:
- Connection Request body MUST be under 300 characters (LinkedIn's hard limit)
- First DM should be under 500 characters, casual and warm
- Professional Follow-up should reference the prior message and add value
- InMail should be 100-200 words, more formal, include a subject line
- Engagement Comment should be a thoughtful comment on hypothetical content they'd post
- charCount must be the actual character count of the body
- All messages must feel genuinely personalized, not templated`;

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          temperature: 0.8,
          max_tokens: 2048,
          response_format: { type: "json_object" },
        }),
      }
    );

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      console.error("Groq API error:", errorText);
      return Response.json(
        { error: "AI service error. Please try again." },
        { status: 502 }
      );
    }

    const groqData = await groqResponse.json();
    const content = groqData.choices?.[0]?.message?.content;

    if (!content) {
      return Response.json(
        { error: "Empty response from AI" },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(content);

    // Recalculate char counts to be accurate
    if (parsed.messages) {
      for (const msg of parsed.messages) {
        msg.charCount = msg.body?.length || 0;
      }
    }

    return Response.json(parsed);
  } catch (error) {
    console.error("Generate error:", error);
    return Response.json(
      { error: "Failed to generate messages. Please try again." },
      { status: 500 }
    );
  }
}
