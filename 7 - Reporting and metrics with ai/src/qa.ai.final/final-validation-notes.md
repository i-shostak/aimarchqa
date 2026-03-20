I would add an automated UAT rollout guard that compares failure rate, flake, retries, and latency against the last stable baseline and blocks or auto-rolls back a feature flag when those metrics spike beyond a threshold.

!! All numbers are true !!!