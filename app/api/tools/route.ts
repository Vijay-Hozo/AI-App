import {
  UIMessage,
  UIDataTypes,
  streamText,
  tool,
  convertToModelMessages,
  stepCountIs,
  InferUITools,
} from "ai";
import { z } from "zod";
import { anthropic } from "@ai-sdk/anthropic";

const tools = {
  getWeather: tool({
    description: "Get weather for a location",

    inputSchema: z.object({
      city: z.string(),
    }),

    execute: async ({ city }) => {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHERMAP_API_KEY}`,
      );

      const data = await response.json();

      return {
        location: {
          name: data.name,
          country: data.sys.country,
          localtime: new Date().toLocaleString(),
        },

        current: {
          temp_c: data.main.temp,

          condition: {
            text: data.weather[0].description,
            code: data.weather[0].id,
          },
        },
      };
    },
  }),
};

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

export async function POST(req: Request) {
  const { messages }: { messages: ChatMessage[] } = await req.json();

  const result = streamText({
    model: anthropic("claude-haiku-4-5"),

    // FIX
    messages: await convertToModelMessages(messages),

    tools,
    stopWhen: stepCountIs(2),
  });

  return result.toUIMessageStreamResponse();
}
