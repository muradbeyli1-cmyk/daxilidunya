import { NextResponse } from "next/server";
import { db } from "@/db";
import { assessments } from "@/db/schema";
import { ageGroupOf, calcAge, isValidDate } from "@/lib/age";
import { aggregate } from "@/lib/signals";
import { AI_SYSTEM, aiPrompt, buildProfile, localNarrative, type ReportInput } from "@/lib/profile";
import type { AssessmentInput } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

async function callOpenAI(prompt: string): Promise<string | null> {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const base = process.env.OPENAI_BASE_URL?.replace(/\/$/, "") || "https://api.openai.com/v1";
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 40000);
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.7,
        messages: [{ role: "system", content: AI_SYSTEM }, { role: "user", content: prompt }],
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const json = await res.json();
    const text: string | undefined = json?.choices?.[0]?.message?.content;
    return text && text.length > 200 ? text.trim() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  let body: AssessmentInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }
  if (!body.name?.trim() || !isValidDate(body.birthDate) || !Array.isArray(body.results)) {
    return NextResponse.json({ error: "invalid input" }, { status: 400 });
  }
  const age = calcAge(body.birthDate);
  if (age < 7 || age > 110) return NextResponse.json({ error: "age" }, { status: 400 });
  const ageGroup = ageGroupOf(age);
  const agg = aggregate(body.results);
  const mode = body.mode === "session" ? "session" : "self";

  const input: ReportInput = {
    name: body.name.trim().slice(0, 80),
    birthDate: body.birthDate,
    ageGroup,
    mode,
    nonVerbal: !!body.nonVerbal,
    clientCode: body.clientCode?.trim().slice(0, 40) || null,
    signals: agg.values,
    counts: agg.counts,
    results: body.results,
    observations: body.observations ?? [],
    sessionNote: body.sessionNote?.slice(0, 1000) ?? null,
    createdAt: new Date().toISOString(),
  };
  const profile = buildProfile(input);
  const ai = await callOpenAI(aiPrompt(input, profile));
  const aiText = ai ?? localNarrative(input, profile);

  const [row] = await db
    .insert(assessments)
    .values({
      name: input.name,
      clientCode: input.clientCode ?? null,
      birthDate: input.birthDate,
      ageGroup,
      mode,
      nonVerbal: input.nonVerbal,
      signals: agg.values,
      results: body.results,
      observations: input.observations,
      sessionNote: input.sessionNote ?? null,
      aiText,
      aiSource: ai ? "openai" : "local",
    })
    .returning({ id: assessments.id });
  return NextResponse.json({ id: row.id });
}
