# VS Code setup for Supabase Edge Functions

The files under `supabase/functions/**` run on the Deno runtime, not Node.js. Their `https://...` imports and the global `Deno` are valid in Supabase Edge Functions. VS Code's regular TypeScript server reports false errors unless the Deno language server is enabled for this folder.

## One-time setup
1. Open this project folder (the folder containing `supabase/`) in VS Code.
2. Install the official **Deno** extension (`denoland.vscode-deno`).
3. Reload VS Code: `Ctrl+Shift+P` -> `Developer: Reload Window`.
4. Open a file under `supabase/functions/`. The workspace settings enable Deno only for that folder; the rest of the website remains on the normal JavaScript/TypeScript tooling.

Do not run `npm install` to fix these specific diagnostics. The imports are Deno URL imports, not npm dependencies. These editor settings do not deploy functions or prove that the functions are production-ready; deployment and runtime/database checks are separate.
