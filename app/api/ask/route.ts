import { NextResponse } from "next/server";
import OpenAI from "openai";
import { profile, projects, skills, experience, achievements, certifications, education } from "@/lib/data";

const source = JSON.stringify({ profile, projects, skills, experience, achievements, certifications, education });

const fallback = (q: string) => {
  const x = q.toLowerCase();
  if (/\bai\b/.test(x) || x.includes("agent") || x.includes("planner")) {
    const project = projects[0];
    return project.title + ": " + project.details.join(" ");
  }
  const project = projects.find(p => x.includes(p.title.toLowerCase()) || p.slug.split("-").some(word => word.length > 5 && x.includes(word)));
  if (project) return project.title + ": " + project.details.join(" ");
  if (x.includes("cloud") || x.includes("deploy")) return "The e-commerce application uses Vercel, Render and TiDB Cloud. The Agentic AI Task Assistant is live on Streamlit.";
  if (x.includes("skill") || x.includes("stack") || x.includes("technology")) return Object.entries(skills).map(([group, items]) => group + ": " + items.join(", ")).join(". ");
  return "Hari is an entry-level Java Backend Developer. The portfolio documents " + projects.map(p => p.title).join(", ") + ", and Core & Advanced Java training at GrasTech.";
};

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question) return NextResponse.json({ answer: "Please ask a question." }, { status: 400 });

  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ answer: fallback(question), mode: "local" });

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5.6-luna",
      instructions: `You are the portfolio assistant for Hari Om Mishra. Answer only from the verified portfolio source below. Do not invent employers, metrics, technologies, links, achievements, dates or responsibilities. If the source does not support an answer, say that the portfolio does not document it. Keep answers concise and useful.\n\nSOURCE:\n${source}`,
      input: question,
    });
    return NextResponse.json({ answer: response.output_text, mode: "openai" });
  } catch {
    return NextResponse.json({ answer: fallback(question), mode: "local-fallback" });
  }
}
