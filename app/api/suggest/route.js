import OpenAI from "openai";
import { buildPrompt } from "@/lib/prompt";

export const runtime = "nodejs";

function jsonError(status, message) {
  return Response.json({ error: message }, { status });
}

function validateCareers(parsed) {
  if (!parsed || typeof parsed !== "object") return false;
  const careers = parsed.careers;
  if (!Array.isArray(careers) || careers.length !== 5) return false;
  for (const c of careers) {
    if (
      typeof c?.title !== "string" ||
      typeof c?.description !== "string" ||
      typeof c?.industry !== "string" ||
      !Array.isArray(c.notable_employers) ||
      c.notable_employers.length !== 5 ||
      !c.notable_employers.every((e) => typeof e === "string")
    ) {
      return false;
    }
  }
  return true;
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return jsonError(400, "Invalid JSON body.");
  }

  const { name, jobs, degree, almaMater } = body ?? {};
  const fields = { name, jobs, degree, almaMater };
  for (const [key, value] of Object.entries(fields)) {
    if (typeof value !== "string" || value.trim().length === 0) {
      return jsonError(400, `Missing or empty field: ${key}.`);
    }
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return jsonError(500, "OPENAI_API_KEY is not configured on the server.");
  }

  const { system, user } = buildPrompt(fields);

  const client = new OpenAI({
    apiKey: apiKey,
    baseURL: "https://openrouter.ai/api/v1",
  });
  let completion;
  try {
    completion = await client.chat.completions.create({
      model: "deepseek/deepseek-v3.2",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 1.1,
    });
  } catch (err) {
    console.error("OpenAI request failed:", err);
    return jsonError(502, "The LLM provider rejected the request.");
  }

  const content = completion.choices?.[0]?.message?.content;
  if (!content) {
    return jsonError(502, "The LLM returned an empty response.");
  }

  let parsed;
  try {
    parsed = JSON.parse(content);
  } catch {
    return jsonError(502, "The LLM response was not valid JSON.");
  }

  if (!validateCareers(parsed)) {
    return jsonError(502, "The LLM response did not match the expected shape.");
  }

  return Response.json({ careers: parsed.careers });
}
