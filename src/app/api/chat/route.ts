import OpenAI from "openai";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { prisma } = await import("@/lib/prisma");
    const conversation = await prisma.conversation.findFirst({
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(conversation?.messages || []);
  } catch (error) {
    console.error("Failed to load chat history:", error);
    return NextResponse.json(
      { error: "Failed to load history" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json().catch(() => null);
    const message =
      body && typeof body === "object" && "message" in body &&
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!message) {
      return NextResponse.json(
        { error: "A non-empty message is required." },
        { status: 400 }
      );
    }

    if (message.length > 8000) {
      return NextResponse.json(
        { error: "Message is too long. Please keep it under 8,000 characters." },
        { status: 413 }
      );
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Chat is not configured. Add OPENROUTER_API_KEY to the server environment." },
        { status: 503 }
      );
    }

    const client = new OpenAI({
      apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      defaultHeaders: {
        "X-OpenRouter-Title": "Chat-Bot",
      },
    });

    const completion = await client.chat.completions.create({
      model: process.env.OPENROUTER_MODEL || "nvidia/nemotron-3.5-lightning:free",
      messages: [
        {
          role: "system",
          content: "You are a helpful, clear, and friendly website support assistant. Answer the user's question directly. If you do not know something about this website, say so rather than inventing details.",
        },
        { role: "user", content: message },
      ],
    });

    const reply = completion.choices[0]?.message?.content?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: "The assistant returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat request failed:", error);
    return NextResponse.json(
      { error: "Unable to generate a reply right now. Please try again." },
      { status: 500 }
    );
  }
}
