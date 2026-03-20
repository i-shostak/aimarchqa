!! Recommendations (Who / What / Why)
Owner: Developers (Auth + Platform)
What: Add targeted rollback guardrails and token-refresh telemetry for jwt_refresh_v2 in UAT.
Why: UAT failure spike aligns with rollout window; faster fault isolation reduces repeated regressions.

Owner: SRE/Infra + Developers
What: Apply Redis capacity controls (CPU alert thresholds, connection pooling review, load test at peak profile).
Why: High Redis CPU overlaps flake/fail surge; infra contention likely amplifies flaky behavior.

Owner: QA Team
What: Introduce a stability gate: block promotion when flake >10 or fail increases >15 run-over-run in same env.
Why: Prevents unstable builds from moving forward and improves release confidence.