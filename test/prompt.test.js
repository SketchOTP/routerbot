import assert from "node:assert/strict";
import test from "node:test";
import { messagesToPrompt, messagesToRoutingPrompt } from "../src/prompt.js";

test("routing classification excludes system instructions but preserves conversation content", () => {
  const messages = [
    {
      role: "system",
      content: "Review the architecture, debug errors, and prove every edge case."
    },
    { role: "user", content: "Summarize the current project state." },
    { role: "assistant", content: "The project is operating normally." }
  ];

  const all = messagesToPrompt(messages);
  const routing = messagesToRoutingPrompt(messages);

  assert.ok(all.startsWith("SYSTEM:"));
  assert.ok(all.includes("Review the architecture"));
  assert.ok(routing.startsWith("USER:"));
  assert.ok(routing.includes("Summarize the current project state."));
  assert.ok(routing.includes("The project is operating normally."));
  assert.ok(!routing.includes("SYSTEM:"));
  assert.ok(!routing.includes("Review the architecture"));
});
