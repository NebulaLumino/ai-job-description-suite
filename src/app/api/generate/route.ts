import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
function getClient() { return new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "", baseURL: "https://api.deepseek.com/v1" }); }

export async function POST(req: NextRequest) {
  try {
    const { roleTitle, seniority, industry, keyRequirements } = await req.json();
    const prompt = `Write a complete, ATS-optimized job description suite:\nRole: ${roleTitle || "Job title"}\nSeniority: ${seniority || "Mid-level"}\nIndustry: ${industry || "Technology"}\nKey Requirements: ${keyRequirements || "Core skills and qualifications"}\n\nInclude: Compelling job title, role summary, key responsibilities (bullet points), required skills/qualifications, nice-to-haves, what makes this role special (culture/benefits), and application CTA.`;
    const completion = await getClient().chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.6 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "No output." });
  } catch (e) { return NextResponse.json({ error: "Failed" }, { status: 500 }); }
}
