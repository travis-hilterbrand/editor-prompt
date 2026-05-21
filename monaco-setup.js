// Monaco custom language and dropdown integration
function highlightTools(editor, toolList) {
  const decorations = [];
  const model = editor.getModel();
  if (!model) return;

  const regex = new RegExp(
    `(?<![\w'-])(${toolList.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\w'-])`,
    "g",
  );

  for (let i = 1; i <= model.getLineCount(); i++) {
    regex.lastIndex = 0;
    const line = model.getLineContent(i);
    let match;
    while ((match = regex.exec(line)) !== null) {
      decorations.push({
        range: new monaco.Range(
          i,
          match.index + 1,
          i,
          match.index + 1 + match[0].length,
        ),
        options: {
          inlineClassName: "tool-highlight",
        },
      });
    }
  }
  highlightTools.decorationIds = editor.deltaDecorations(
    highlightTools.decorationIds || [],
    decorations,
  );
}

// Register Monaco completion provider for tool names
function registerToolCompletion(toolList) {
  monaco.languages.registerCompletionItemProvider("plaintext", {
    provideCompletionItems: function (model, position) {
      const suggestions = toolList.map((tool) => ({
        label: tool,
        kind: monaco.languages.CompletionItemKind.Function,
        insertText: tool,
        detail: "Tool",
        documentation: "Insert tool name",
      }));
      return { suggestions };
    },
  });
}

window.addEventListener("DOMContentLoaded", function () {
  require.config({
    paths: { vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs" },
  });
  require(["vs/editor/editor.main"], function () {
    const toolList = [
      "advance-room-state",
      "answer_agent",
      "close_room",
      "human_request_agent",
      "q2-show-account-transaction",
      "room_management_agent",
    ];
    const editor = monaco.editor.create(document.getElementById("container"), {
      value: `Route queries to 'answer_agent' for general questions.\nIf user requests a human, route to 'human_request_agent'.\nUse 'room_management_agent' for room operations.\nCall 'close_room' tool when user request to close room.\nRoute requests for advance the room status or move room to next state to 'advance_room_state_agent'.\nCall advance-room-state tool when user request to advance the room status or more room to new state.\nCall q2-show-account-transaction tool when user ask for account transactions.\n`,
      automaticLayout: true,
      formatOnPaste: true,
      formatOnType: true,
      glyphMargin: true,
      language: "plaintext",
      minimap: { enabled: false },
      quickSuggestions: true,
      renderValidationDecorations: "on",
      suggestOnTriggerCharacters: true,
      theme: "hc-light",
      wordWrap: "on",
    });
    // Add CSS for purple highlight
    const style = document.createElement("style");
    style.innerHTML = `.monaco-editor .tool-highlight { color: #a259f7 !important; font-weight: bold; }`;
    document.head.appendChild(style);
    // Highlight tools
    highlightTools(editor, toolList);
    editor.onDidChangeModelContent(() => {
      highlightTools(editor, toolList);
    });
    // Register Intellisense for tools
    registerToolCompletion(toolList);
  });
});
