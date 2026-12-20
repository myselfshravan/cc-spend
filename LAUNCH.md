# Launch post draft

## X / Twitter

I wanted to know what my Claude Code habit is actually worth, so I built cc-spend.

One command:

    npx @shravanrevanna/cc-spend

It reads every Claude Code transcript on your machine, dedupes the streamed copies, folds subagents into the turn that spawned them, and prices every token at Anthropic list rates, 1h cache writes included.

Cost per day, model, project, session and turn. Every account side by side. 100% local.

github.com/myselfshravan/cc-spend

## LinkedIn

**Your Claude Code plan is worth more than you think. Now you can see exactly how much.**

cc-spend is a one-command local dashboard for Claude Code usage. Run `npx @shravanrevanna/cc-spend` and it opens a dashboard showing:

- API-equivalent spend per day, model, project, session and individual turn
- Cache savings, with 5-minute and 1-hour cache writes each priced correctly
- Subagent cost attributed to the exact turn that launched it
- Work and personal accounts side by side
- CSV and JSON export of everything

It gets the accounting right where naive counters don't: Claude Code writes each response as several rows and copies rows into resumed sessions, so cc-spend dedupes by request and message id before adding a single token.

Zero telemetry. Binds to localhost and rejects DNS-rebinding, so your prompts never leave your machine.

Open source, MIT: https://github.com/myselfshravan/cc-spend
