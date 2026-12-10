# Picode papercuts

Tool, harness, and setup friction. Check an issue's Solved box to close it.

## PC-001 — Chrome remote debugging disabled for browser setup
- [ ] Solved
- Reported: 2026-12-10T00:44:22.299Z · coordinator · coordinator
- Area: pi-browser-harness
- Reports: 1
- Problem: browser_setup returned 'Browser remote debugging needs to be enabled' and could not connect to the selected Chrome instance.
- Impact: Could not use the connected browser to render the two public launch sites.
- Workaround: Fetched Lyricut's public pages directly and used the Gumroad storefront's public product feed and listing to verify the release details.
- Help needed: Enable and allow remote debugging in the selected Chrome profile if direct browser checks are needed.

## PC-002 — browser_setup fails: remote debugging not enabled
- [ ] Solved
- Reported: 2026-12-10T00:51:06.051Z · builder · builder
- Area: browser harness
- Reports: 1
- Problem: browser_setup returned "Browser remote debugging needs to be enabled" (chrome://inspect remote debugging not ticked).
- Impact: Could not open the preview in Chrome via browser tools; used headless Chrome CLI screenshot instead.
- Workaround: /Applications/Google Chrome.app headless --screenshot on file:// URL.
- Help needed: Enable remote debugging in Chrome if browser_* tools are wanted.

## PC-003 — Follow-up request not surfaced to worker mid-run
- [ ] Solved
- Reported: 2026-12-10T01:25:47.182Z · builder · builder
- Area: picode inbox delivery
- Reports: 1
- Problem: Coordinator request #01M9ERTDTP4DXQB2G0PH4VB8XR was moved to inbox/processed but never shown in my conversation; I only learned of it from a picode_finish warning ("2 owed replies outstanding") and picode_status.
- Impact: I called picode_finish on the first task before seeing the follow-up, so the final report went out as a plain note and the follow-up had to be done after closing out.
- Workaround: Ran picode_status, read the JSON from .picode/picodes/builder/inbox/processed/, then did the work.
- Help needed: none

## PC-004 — Worker did not see queued request until picode_status
- [ ] Solved
- Reported: 2026-12-10T01:27:05.509Z · coordinator · coordinator
- Area: picode messaging
- Reports: 1
- Problem: A second expects=true request sent to a busy builder reached its inbox but wasn't surfaced to it until it ran picode_status; the builder also replied to the first request with a plain note (no re), leaving the obligation open.
- Impact: Publish step was delayed and the coordinator barrier stayed pending until a manual nudge.
- Workaround: Sent a plain note asking the builder to reply with re=<id>; it then checked picode_status and found the queued request.
- Help needed: none
