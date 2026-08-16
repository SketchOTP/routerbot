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
 * System instructions describe the client/model contract, not the operator's
 * task. Including them in task classification lets a tool-oriented client
 * accidentally route on words such as "review", "debug", or "architecture"
 * from its protocol prompt instead of the user's request.
 */
export function messagesToRoutingPrompt(messages = []) {
  return messagesToPrompt(
    messages.filter((message) => String(message?.role ?? "user").toLowerCase() !== "system")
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
