# Codex direct tool manuals

[Assistant Guide](README.md) · [Read on getvalo.dev](https://getvalo.dev/guide/codex-direct-tools?ref=gh)

Search this file by tool name or task. The declarations on the current turn determine which direct tools are installed and which parameters they accept. These tools are called directly, not through the JavaScript catalog.

## functions.exec: find or call a nested tool

Use raw JavaScript in the isolate. **Tool Context** can omit a nested declaration from the startup list. Search the live catalog by name or by words in its description, read the matching entry and call its exact identifier on `tools`. This also works for Valo, shell commands, image generation, and web lookup when installed.

```javascript
const q = 'current time'
text(ALL_TOOLS.filter(t => t.name.split('__').at(-1).replaceAll('_',' ') === q ||
  (t.name+' '+t.description).toLowerCase().includes(q)).map(t => [t.name, t.description.split('\n')[0]]))
```

Compare the returned names and summaries when several match. Check the full description of the intended tool before calling `await tools[name](args)` with its exact name. Use the return helper for the result type. Never print raw image or audio bytes. Await pending work before the isolate exits. For a yielded call, resume the cell with functions.wait. The catalog contains callable nested tools, not the direct controls below.

### Exec runtime and return helpers

Run JavaScript code to orchestrate/compose tool calls

- Evaluates the provided JavaScript code in a fresh V8 isolate as an async module.
- All nested tools are available on the global `tools` object, for example `await tools.exec_command(...)`. Tool names are exposed as normalized JavaScript identifiers, for example `await tools.mcp__ologs__get_profile(...)`.
- Nested tool methods take either a string or an object as their input argument.
- Nested tools return either an object or a string, based on the description.
- Runs raw JavaScript -- no Node, no file system, no network access, no console.
- Accepts raw JavaScript source text, not JSON, quoted strings, or markdown code fences.
- You may optionally start the tool input with a first-line pragma like `// @exec: {"yield_time_ms": 10000, "max_output_tokens": 1000}`.
- `yield_time_ms` asks `exec` to yield early if the script is still running. Defaults to 30000 ms.
- `max_output_tokens` sets the token budget for direct `exec` results. Defaults to 10000 tokens.
- When the JS code is fully evaluated, the isolate's lifetime ends and unawaited promises are silently discarded.
- Global helpers:
- `exit()`: Immediately ends the current script successfully (like an early return from the top level).
- `text(value: string | number | boolean | undefined | null)`: Appends a text item. Non-string values are stringified with `JSON.stringify(...)` when possible.
- `image(imageUrlOrItem: string | { image_url: string } | ImageContent)`: Appends an image item. `image_url` should be a base64-encoded `data:` URL. To forward an MCP tool image, pass an individual `ImageContent` block from `result.content`, for example `image(result.content[0])`.
- `audio(audioUrlOrItem: string | { audio_url: string } | AudioContent)`: Appends an audio item. `audio_url` should be a base64-encoded `data:` URL. To forward an MCP tool audio block, pass an individual `AudioContent` block from `result.content`, for example `audio(result.content[0])`.
- `generatedImage(result: { image_url: string; output_hint?: string })`: Appends an image-generation result and its optional output hint. HTTP(S) URLs are not supported.
- `store(key: string, value: any)`: stores a serializable value under a string key for later `exec` calls in the same session.
- `load(key: string)`: returns the stored value for a string key, or `undefined` if it is missing.
- `notify(value: string | number | boolean | undefined | null)`: immediately injects an extra `custom_tool_call_output` for the current `exec` call. Values are stringified like `text(...)`.
- `setTimeout(callback: () => void, delayMs?: number)`: schedules a callback to run later and returns a timeout id. Pending timeouts do not keep `exec` alive by themselves; await an explicit promise if you need to wait for one.
- `clearTimeout(timeoutId?: number)`: cancels a timeout created by `setTimeout`.
- `ALL_TOOLS`: metadata for the enabled nested tools as `{ name, description }` entries.
- `yield_control()`: yields the accumulated output to the model immediately while the script keeps running.

Some deferred nested tools may be omitted from this description. They are still available on the global `tools` object and listed in `ALL_TOOLS`.
To find one, filter `ALL_TOOLS` by `name` and `description`.

Tool availability can change between calls.

Shared MCP Types:

```ts
type Role = "user" | "assistant";
type MetaObject = Record<string, unknown>;
type Annotations = {
  audience?: Role[];
  priority?: number;
  lastModified?: string;
};
type Icon = {
  src: string;
  mimeType?: string;
  sizes?: string[];
  theme?: "light" | "dark";
};
type TextResourceContents = {
  uri: string;
  mimeType?: string;
  _meta?: MetaObject;
  text: string;
};
type BlobResourceContents = {
  uri: string;
  mimeType?: string;
  _meta?: MetaObject;
  blob: string;
};
type TextContent = {
  type: "text";
  text: string;
  annotations?: Annotations;
  _meta?: MetaObject;
};
type ImageContent = {
  type: "image";
  data: string;
  mimeType: string;
  annotations?: Annotations;
  _meta?: MetaObject;
};
type AudioContent = {
  type: "audio";
  data: string;
  mimeType: string;
  annotations?: Annotations;
  _meta?: MetaObject;
};
type ResourceLink = {
  icons?: Icon[];
  name: string;
  title?: string;
  uri: string;
  description?: string;
  mimeType?: string;
  annotations?: Annotations;
  size?: number;
  _meta?: MetaObject;
  type: "resource_link";
};
type EmbeddedResource = {
  type: "resource";
  resource: TextResourceContents | BlobResourceContents;
  annotations?: Annotations;
  _meta?: MetaObject;
};
type ContentBlock =
  | TextContent
  | ImageContent
  | AudioContent
  | ResourceLink
  | EmbeddedResource;
type CallToolResult<TStructured = { [key: string]: unknown }> = {
  _meta?: MetaObject;
  content: ContentBlock[];
  isError?: boolean;
  structuredContent?: TStructured;
  [key: string]: unknown;
};
```

## functions.wait

Waits on a yielded `exec` cell and returns new output or completion.

- Use `wait` only after `exec` returns `Script running with cell ID ...`.
- `cell_id` identifies the running `exec` cell to resume.
- `yield_time_ms` controls how long to wait for more output before yielding again. Defaults to 10000 ms.
- `max_tokens` limits how much new output this wait call returns. Defaults to 10000 tokens.
- `terminate: true` stops the running cell; false or omitted waits for output.
- `wait` returns only the new output since the last yield, or the final completion or termination result for that cell.
- If the cell is still running, `wait` may yield again with the same `cell_id`.
- If the cell has already finished, `wait` returns the completed result and closes the cell.

## functions.request\_user\_input

Request user input for one to three short questions and wait for the response. This tool is only available in Plan mode.

## functions.request\_user\_input\_async

Ask the user one or more questions during ongoing work. Use this tool only to request missing information, preferences, constraints, clarification, or approval. The tool returns immediately without ending the turn or waiting for a reply; any reply arrives asynchronously as a new user message. Keep questions concise, self-contained, and easy to understand, using a level of detail appropriate to the user and task. The UI always allows a free-text answer, including when suggested options are provided. A preselected option is not submitted automatically.

## functions.send\_message\_to\_user\_async

Send a concise message that needs the user's attention during ongoing work. The tool returns immediately without ending the turn or waiting for a reply; any reply arrives asynchronously as a new user message. Use this tool to report a critical blocker or a finding that may change the task's direction, or to answer a user question or status request received while work is still in progress. Use this tool when a message needs the user's immediate attention; use commentary for routine progress and intermediate context. Use clear formatting, such as bolding questions, to make requests easy to notice and answer.

## clock.sleep

Pause execution for a specified duration. The sleep ends early when new input arrives for the active turn. Returns the elapsed wall-clock time.

## collaboration.followup\_task

Send a follow-up task to an existing non-root target agent and trigger a turn if it is idle. If the target is already running, deliver the task promptly at message boundaries while sampling, or after the pending tool call completes.

## collaboration.interrupt\_agent

Interrupt an agent's current turn, if any, and return its previous status. The agent remains available for messages and follow-up tasks.

## collaboration.list\_agents

List live agents in the current root thread tree. Optionally filter by task-path prefix.

## collaboration.send\_message

Send a message to an existing agent. The message will be delivered promptly. Does not trigger a new turn.

## collaboration.spawn\_agent

Start a helper when authorized. Use an exact role listed on the current tool declaration. Prefer inherited model and effort. A full fork inherits the prior conversation and cannot override its model or effort; a fresh fork must receive the context it needs. Child and parent share tools and workspace. Assign clear ownership; do not overwrite another worker?s work.

## collaboration.wait\_agent

Wait for a mailbox update from any live agent, including queued messages and final-status notifications. The wait also ends early when new user input is steered into the active turn. Does not return the content; returns either a summary of which agents have updates (if any), an interruption summary for steered input, or a timeout summary if no activity arrives before the deadline.

## mcp\_\_cua\_repl.js

Control native apps or browsers on the user’s computer by reading or operating UI. Prefer purpose-built skills, connectors, APIs, or CLIs when available.

On the first invocation of `cua_repl`, or after resetting it, execute exactly one of the API calls shown below, optionally assigning its result to a variable. Do not add other API calls, waits, or snapshots to that invocation.
The tool result will include documentation and, when creating or selecting a tab or selecting an app, its initial UI state. Selecting a browser does not open a tab. Read that result before continuing.
Use only APIs described in the tool instructions or returned documentation.

When you need an inventory of available apps, browsers, and tabs, get a snapshot of all enabled surfaces. Otherwise, use the relevant entry point below:

```javascript
await cua.getState();
```

Use the first matching browser control option from the user's request:

For a tab @-mention (`mention=tab-v1`):
Pass the complete `plugin://...` URL to get the referenced tab.

```javascript
let tab = await cua.getTab({ mention: tabMentionUrl });
```

For an existing tab identified by URL in browser context (including the current IAB tab):

```javascript
let tab = await cua.getTab({ url }, { browser: browserId });
```

Known tab ID (`tabId` or `providerTabId`) and browser (name or browser @-mention):

```javascript
let tab = await cua.getTab(tabId, { browser: browserId });
```

To open a URL in the in-app browser (`@Browser`):

```javascript
let tab = await cua.createBrowserTab("iab", url, { visible: boolean });
```

To open a URL in another named browser: pass its name directly; do not call `getBrowser` first.

```javascript
let tab = await cua.createBrowserTab(browserName, url, browserOptions);
```

Known URL, only when the user has not specified a browser by name or @-mention:

```javascript
let browser = await cua.getBrowser({ url });
```

Browser IDs and options:

- `"mcpapps"`: use `cua.getBrowser({ id: "mcpapps" })` for existing full-screen MCP Apps in the task’s side panel.
- `"iab"` (in-app browser): in `createBrowserTab`, use `visible: true` to show the browser; `false` to keep it hidden.
- `"dot"` (Dot): use only when present in browser inventory. It accesses tabs on Dot's active main thread. `cua.getTab(tabId, { browser: "dot" })` selects an existing tab. `cua.createBrowserTab("dot", url, { visible: boolean })` creates one with the same visibility options as `"iab"`.
- `"chrome"` (@Chrome), `"edge"` (@Edge): pass a short, emoji-prefixed `sessionName` (e.g. `"🔎 Task"`) to `createBrowserTab` when starting a task.

If the user specifies an app to use, get the app by name, bundle ID, or path:

```javascript
let app = await cua.getApp("Example App");
```

To add other content to the tool result, use `nodeRepl.write(value)` for text or other values and `await nodeRepl.emitImage(image)` for images. The APIs listed above already display their documentation or UI state; do not wrap their results in `write` or `emitImage`.

If your context begins with a summary of an existing computer use task, call `await cua.rewriteDocumentation()` before continuing the computer use task to ensure you have a complete view of the necessary documentation.

Each `cua_repl.js` call opens or continues a browser activity. Keep consecutive calls together. The activity stays open across messages until you emit completion commentary.

**Manual takeover takes priority over the table below.** For a required manual browser step, call the documented takeover API before asking the user to act, unless takeover is already pending. Explain the required step in your final reply. Tab marking alone does not transfer control. While waiting for the user to finish and return control, emit no completion and make no CUA calls, even when answering side questions. The takeover API returning does not end this wait. When the user returns or unblocks you, resume browser work and apply the table. If they cancel, replace, or no longer need the browser work, close the activity before answering, even without another CUA call.

Completion is a standalone assistant commentary message containing only `::browser-complete{title="<headline>"}`. Never put it in a tool call or final reply. Use 3–6 words starting with a past-tense verb to describe the observed outcome. Omit identifiers.

After a user cancels pending browser work: commentary `::browser-complete{title="Stopped browser work"}`, then the final acknowledgement. No browser call is needed.

For an open browser activity:

| Next action | Required output order |
| - | - |
| Another CUA call | Continue without completion. |
| A non-CUA tool, final reply, or chat question | Finish required tab marking, emit completion, then take that action in the same response. |

With no open activity, emit no completion. Later CUA use requires a fresh completion at the next table boundary.

If you need a one-time sign-in code, information, or confirmation from the user, follow the table and ask in chat. One-time code entry alone does not require takeover. This tool is part of plugin `unified-computer-use`.

## mcp\_\_cua\_repl.js\_reset

Reset the persistent cua\_repl JavaScript session. All JavaScript bindings are discarded. The next cua\_repl.js call initializes a fresh runtime for the enabled surfaces. This does not close browser tabs or native apps, or erase their state. This tool is part of plugin `unified-computer-use`.
