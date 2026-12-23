# LOOP.md

Use this loop for **one observable outcome at a time**. Start with the next action in `HANDOFF.md` and the acceptance criteria in `TASK.md`.

## 0. Context Check
Respect the **60% soft / 80% hard** limits in `CONTEXT.md`. If nearing 80% (or switching agents), update `HANDOFF.md` before compacting.

## 1. Build
Write down what should happen and capture current behavior. Check `git status --short --branch` before editing. Make the smallest change that delivers the outcome. For a baseline check, build the existing app unchanged.

Run from the repository root:
```sh
pnpm run type-check
pnpm run lint
pnpm run format:check
pnpm run test
pnpm run build
git diff --check
```

## 2. Play
Use the result as a visitor, editor, or API client would. Try the main flow **and** one failure or recovery path.
- **Website:** Run `pnpm start` after building. Check desktop and phone viewports (per `DESIGN.md` if present). Let entrances finish; record viewport width, document width, and missing assets. Check keyboard navigation, refresh, back navigation, and browser console. Stop temporary servers afterward.
- **Forms:** Mock external delivery. Test success, invalid input, retries, and service failure. Verify the exact message shown to the visitor.
- **API & data:** Use disposable records. Inspect both the response payload and stored DB row. For migrations, test an empty database **and** an upgrade from populated test data.

## 3. Feedback
Compare actual behavior against acceptance criteria. Record steps, expected result, actual result, and evidence. Keep user feedback distinct from your own observations. Flag anything you could not verify.

> Example: A link can return HTTP 200 and still show "Case study not found." Check the destination URL and rendered heading together.

## 4. Repeat
- **Gap found:** Turn the observation into a specific change, return to **Build**, replay the exact steps, and check related behavior.
- **Verified:** Mark the task complete in `TASK.md`. Update `PHASE.md` if the phase closes. Refresh `HANDOFF.md` with the evidence and next open task. Commit the working checkpoint.
- **Blocked or switching agents:** Leave the task open. Record the last successful step, blocker, and exact action to resume in `HANDOFF.md`.
