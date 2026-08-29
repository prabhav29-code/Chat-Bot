import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const conversation = await prisma.conversation.findFirst({
      include: {
        messages: {
          orderBy: {
            createdAt: "asc",
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(
      conversation?.messages || []
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to load history" },
      { status: 500 }
    );
  }
}