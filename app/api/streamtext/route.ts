import { streamText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    const result = streamText({
      model: anthropic("claude-haiku-4-5"),
      prompt,
    });

    return result.toTextStreamResponse();
  } catch (error) {
    console.error(error);

    return new Response(
      JSON.stringify({ error: "Failed to stream text" }),
      {
        status: 500,
      }
    );
  }
}