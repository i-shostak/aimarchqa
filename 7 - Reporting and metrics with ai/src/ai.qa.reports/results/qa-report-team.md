GOOD PROMPT:

QA Summary Report — Regression Sprint 20
📊 Overall Results
Total tests: 100
Passed: 92
Failed: 8
🔍 Top 3 Failing Modules
Checkout — 4 failed
Orders — 3 failed
Search — 1 failed
🧾 Linked Defect IDs
DEF-1023 (Checkout critical workflow)
DEF-1027 (Orders data-sync major)
DEF-1031 (Search filter minor)
🧠 Root Causes & Risks
Root causes appear to be concentrated in checkout order-state handling and backend data sync for orders. We also observed flaky behavior in complex transaction paths causing inconsistent pass/fail across runs. Risks include delayed release due to high-impact checkout regressions and potential customer checkout abandonment if not fixed before production cutover.

📈 Pass/Fail Rates Table
Metric	Count	Rate (%)
Passed	92	92%
Failed	8	  8%
Flaky	  3	  3% (subset)

Pass:  [████████████████████████████████████████████████] 92
Fail:  [████] 8

BAD PROMPT: 
Test Results Summary
📌 Suite
Regression – Sprint 20
✅ Overall Outcomes
Total tests: 100
Passed: 92
Failed: 8
Flaky: 3
🧠 Defects by Severity
Critical: 2
Major: 3
Minor: 4
🔍 Module-level Failures
Checkout: 4 fails
Search: 1 fail
Orders: 3 fails
Profile: 0 fails
Login: 0 fails
💡 Quick Insight
The suite is strong with a 92% pass rate, but the highest risk is in Checkout and Orders (together 7 of 8 failures), and there are still 5 high-severity defects (critical + major).