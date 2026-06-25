import { anthropic, AnthropicLanguageModelOptions } from "@ai-sdk/anthropic";
import { streamText, convertToModelMessages } from "ai";
import { MyUIMessage } from "./types";

export async function POST(req: Request) {
  try {
    const { messages }: { messages: MyUIMessage[] } = await req.json();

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
      messageMetadata: ({ part }) => {
        if (part.type === "start") {
          return {
            createdAt: Date.now(),
          };
        }
        if (part.type === "finish") {
          console.log(part.totalUsage);
          return {
            totalTokens: part.totalUsage.totalTokens,
          };
        }
      },
      sendReasoning: true,
    });
  } catch (error) {
    console.error("Error streaming chat completion:", error);
    return new Response("Failed to stream chat completion", { status: 500 });
  }
}
