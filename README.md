# AgentGuard by elcryptoboy

Security guardrails for autonomous AI agents.

## What it does
AgentGuard evaluates proposed agent actions before execution and returns three decisions:
- SAFE — execute within policy
- REVIEW — require human approval
- BLOCKED — stop the action

## MVP
The current demo is a fast, dependency-light security dashboard designed for hackathons and product validation. It demonstrates least-privilege policy decisions without claiming that any system is unhackable.

## Roadmap
- Real policy engine and signed audit events
- Vercel AI SDK / AI Gateway integration
- Vercel Sandbox isolation for risky tool execution
- Bot protection and rate limiting
- Persistent audit storage
- Team RBAC and approvals
- Optional cryptographic audit anchoring

Built by **elcryptoboy**.
