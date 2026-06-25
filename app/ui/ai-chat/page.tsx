"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import ReactMarkdown from "react-markdown";

import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";

import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";

import {
  Reasoning,
  ReasoningContent,
  ReasoningTrigger,
} from "@/components/ai-elements/reasoning";

import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputHeader,
  PromptInputTextarea,
  PromptInputSubmit,
  PromptInputTools,
  PromptInputActionMenu,
  PromptInputActionMenuTrigger,
  PromptInputActionMenuContent,
  PromptInputActionAddAttachments,
  PromptInputActionAddScreenshot,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";

import {
  Attachments,
  Attachment,
  AttachmentPreview,
  AttachmentRemove,
  usePromptInputAttachments,
} from "@/components/ai-elements/attachments";

function PromptInputAttachmentsDisplay() {
  const { attachments } = usePromptInputAttachments();

  if (!attachments.length) return null;

  return (
    <Attachments>
      {attachments.map((file) => (
        <Attachment key={file.name}>
          <AttachmentPreview />
          <AttachmentRemove />
        </Attachment>
      ))}
    </Attachments>
  );
}

export default function AiChatPage() {
  const [message, setMessage] = useState("");

  const { messages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/ai-chat",
    }),
  });

  async function handleSubmit(input: PromptInputMessage) {
    if (!message.trim()) return;

    await sendMessage({
      text: message,
      files: input.files,
    });

    setMessage("");
  }

  return (
    <div className="h-screen flex flex-col">

      <Conversation className="flex-1">
        <ConversationContent>

          {messages.map((msg) => (
            <Message key={msg.id} from={msg.role}>

              <MessageContent>

                {msg.parts.map((part, index) => {
                  if (part.type === "text") {
                    return (
                      <MessageResponse key={index}>
                        <ReactMarkdown>
                          {part.text}
                        </ReactMarkdown>
                      </MessageResponse>
                    );
                  }

                  if (part.type === "reasoning") {
                    return (
                      <Reasoning
                        key={index}
                        isStreaming={status === "streaming"}
                      >
                        <ReasoningTrigger />
                        <ReasoningContent>
                          {part.text}
                        </ReasoningContent>
                      </Reasoning>
                    );
                  }

                  return null;
                })}

              </MessageContent>

            </Message>
          ))}

        </ConversationContent>

        <ConversationScrollButton />
      </Conversation>

      {error && (
        <div className="p-2 text-red-500">
          {error.message}
        </div>
      )}

      <PromptInput
        onSubmit={handleSubmit}
        className="border-t"
        globalDrop
        multiple
      >
        <PromptInputHeader>
          <PromptInputAttachmentsDisplay />
        </PromptInputHeader>

        <PromptInputBody>
          <PromptInputTextarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask anything..."
          />
        </PromptInputBody>

        <PromptInputFooter>

          <PromptInputTools>

            <PromptInputActionMenu>
              <PromptInputActionMenuTrigger />

              <PromptInputActionMenuContent>
                <PromptInputActionAddAttachments />
                <PromptInputActionAddScreenshot />
              </PromptInputActionMenuContent>

            </PromptInputActionMenu>

          </PromptInputTools>

          <PromptInputSubmit
            status={status}
            disabled={!message.trim()}
          />

        </PromptInputFooter>

      </PromptInput>

      {status === "streaming" && (
        <button
          onClick={stop}
          className="fixed bottom-5 right-5 rounded bg-red-500 px-4 py-2 text-white"
        >
          Stop
        </button>
      )}
    </div>
  );
}