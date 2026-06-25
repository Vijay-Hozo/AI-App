import { anthropic, AnthropicLanguageModelOptions } from "@ai-sdk/anthropic";
import { streamText, UIMessage, convertToModelMessages } from "ai";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: UIMessage[] } = await req.json();

    const result = streamText({
      model: anthropic("claude-opus-4-6"),
      messages: await convertToModelMessages(messages),
      providerOptions: {
        anthropic: {
          thinking: { type: "adaptive" },
        } satisfies AnthropicLanguageModelOptions,
      },
    });

    return result.toUIMessageStreamResponse({
      sendReasoning: true,
    });
  } catch (error) {
    console.error("Error streaming chat completion:", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
}
