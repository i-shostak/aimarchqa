Short QA readout:

!! Environment differences
UAT is the outlier. Failures rise 50 -> 70 -> 80 across runs 42-44, while DEV is 20 and PROD is 10.
Execution time also degrades only in UAT: avg time 870 -> 890 -> 920 ms, and slowest tests 3200 -> 3550 -> 3750 ms.
DEV and PROD are stable and faster, so this does not look like a global test-suite issue.
!! Instability start and correlation
Instability starts at run-42 in UAT.
That aligns directly with the Auth deployment jwt_refresh_v2 at 03:10.
It is reinforced by Redis CPU alerts at 03:15 and again at 04:40, which match the worsening flake and retry pattern.
Most likely reading: rollout introduced load/path instability, and Redis pressure amplified it.
!! Forecast for next 2 runs
Assumption: no rollback or infra fix, and recent UAT trend continues with slight taper.
Expected failed tests next 2 UAT runs: about 90-95, then 100-110.
Basis: recent UAT fail growth is strongly upward, with matching increases in flake, retries, avg time, and slowest test duration.
!! Mitigations
Pause or roll back jwt_refresh_v2 in UAT.
Reason: the failure spike begins exactly with that deployment, making it the strongest change-correlated suspect.
Stabilize Redis capacity and investigate auth-session/cache usage.
Reason: CPU alerts closely track the degraded runs, so infra stress is likely worsening latency and retries.
Split failures by Auth-dependent tests and compare pre/post rollout traces.
Reason: this will confirm whether the issue is concentrated in token refresh flows versus general platform slowdown, which is the fastest path to root cause.