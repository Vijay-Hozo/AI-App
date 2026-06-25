import { UIMessage } from "ai";
import { z } from "zod";

export const MetadataSchema = z.object({
  createdAt: z.number().optional(),
  totalTokens: z.number().optional(),
});

export type MessageMetadata =
  z.infer<typeof MetadataSchema>;

export type MyUIMessage =
  UIMessage<MessageMetadata>;