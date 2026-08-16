export function messagesToPrompt(messages = []) {
  return messages
    .map((message) => {
      const role = message.role ?? "user";
      const content = normalizeContent(message.content);
      return `${role.toUpperCase()}:\n${content}`;
    })
    .join("\n\n");
}

/**
 * Build the task text used for automatic routing classification.
 *
 * Only operator user messages describe the task being routed. System
 * instructions and assistant/tool history describe the protocol or prior
 * execution, not a new task; including them can route on incidental words
 * such as "review", "debug", or "architecture".
 */
export function messagesToRoutingPrompt(messages = []) {
  return messagesToPrompt(
    messages.filter((message) => String(message?.role ?? "user").toLowerCase() === "user")
  );
}

function normalizeContent(content) {
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part?.type === "text") return part.text ?? "";
        return JSON.stringify(part);
      })
      .join("\n");
  }
  if (content == null) {
    return "";
  }
  return JSON.stringify(content);
}
