# Agent Instructions — Personal Digital CV

## Source of truth

- Read [PORTFOLIO_MASTER_CONTEXT.md](PORTFOLIO_MASTER_CONTEXT.md) before each milestone. It defines the design, architecture, features, and workflow.
- For visual work, use the [owner-approved 5.1R mockup](docs/references/approved-design-reference.png) and [current design system](docs/DESIGN_SYSTEM.md). The owner reviews the rendered result separately.
- Read [PROGRESS.md](PROGRESS.md), inspect the Git status, and review the relevant code before editing.
- Follow assignment and privacy requirements, then the owner's latest explicit instructions and the approved master context. Report conflicts and get owner approval for changes to the visual direction, stack, content architecture, feature scope, or factual content.
- Treat unconfirmed personal data as missing. Use factual, owner-verified content and approved assets.

## Development

- Use React, Vite, JavaScript JSX, semantic HTML5, custom CSS3, Lucide React, and Motion.
- Store approved public content as JSON in `src/content/` and use `src/data/portfolio.js` as the loader and normalization layer. Use Decap CMS for routine edits once available.
- Read [CMS Architecture](docs/CMS_ARCHITECTURE.md) before changing collections, settings, media paths, or the deployment workflow. Preserve mandatory assignment sections when CMS data is empty or hidden.
- Prefer focused edits that preserve working components, shared tokens, responsive layouts, and both themes.
- Preserve keyboard access, visible focus, and reduced-motion support.
- Keep the front-end baseline and add dependencies only when necessary. Get owner approval for external integrations, a custom backend, or paid services.

## Autonomous Execution

- Carry out routine development tasks independently within the assigned scope, the project workspace, and available system permissions. Inspect files, make focused edits, run local checks, and resolve routine failures without asking the owner to reconfirm work already authorized.
- Obtain explicit owner approval before destructive actions, major architecture changes, access outside the workspace, Git pushes, deployments, or other risky actions.
- Follow system approval requirements and the existing project review gates.

## Quality and safety

- Run `npm run lint` and `npm run build` when relevant. Use Playwright when available and Chrome manual checks as the fallback.
- Record the actual outcome and environment. Assign Pass only after the check runs successfully.
- Treat tracked JSON, uploads, hidden entries, branches, and history as public. Keep secrets, NIM, and raw private material out of the repository. Validate CMS URLs and render user-provided text safely.
- Use a loopback Decap Proxy for local CMS QA and owner-approved managed authentication for production. Verify editor write permissions and actual GitHub-to-Vercel deployments separately.
- Obtain owner approval before pushing, publishing, deleting files, or performing destructive Git operations. Preserve unrelated user changes.

## Handover

- Read [SESSION_HANDOVER.md](SESSION_HANDOVER.md) when resuming in a new session. Use it to locate the current gate and the verified evidence in PROGRESS.md.
- Record final owner approval of the visual result and explicit publication authorization before starting the release stage.
- Work on the milestone requested by the owner. Stop at its review gate and wait for approval before starting the next milestone.
- Update `PROGRESS.md` with the changed files, actual verification, unresolved items, and the next action.
- Record approved baseline changes in the master changelog. Follow the Git checkpoint and alternating-agent workflow in sections 9 and 14 of the master.
