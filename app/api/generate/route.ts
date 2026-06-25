/* eslint-disable @typescript-eslint/no-explicit-any */
import { generateText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { text } = await generateText({
      model: anthropic('claude-haiku-4-5'),
      prompt: body.prompt,
    });

    return Response.json({
      output: text,
    });

  } catch (error: any) {
    console.error(error);

    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}