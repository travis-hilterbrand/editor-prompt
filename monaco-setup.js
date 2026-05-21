require.config({
  paths: { vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.45.0/min/vs" },
});
require(["vs/editor/editor.main"], function () {
  monaco.editor.create(document.getElementById("container"), {
    value: `Route queries to 'answer_agent' for general questions.
If user requests a human, route to 'human_request_agent'.
Use 'room_management_agent' for room operations.
Call 'close_room' tool when user request to close room.
Route requests for advance the room status or move room to next state to 'advance_room_state_agent'.
Call advance-room-state tool when user request to advance the room status or more room to new state.
Call q2-show-account-transaction tool when user ask for account transactions.
`,
    language: "plaintext",
    theme: "vs-dark",
    automaticLayout: true,
    minimap: { enabled: false },
    wordWrap: "on",
  });
});
