## Chapter 1 – Customer Order Dataset
Prompt used: "Generate 15 customer orders ..."
Observations:
- Values are realistic but totals sometimes inconsistent.
- Status distribution is roughly balanced.
- Useful as a baseline for Chapter 2 refinement.

## Chapter 2 – Data Variety and Extended Schema
Prompt used:
  "Create a new file "customer-orders-chapter-2-variety.json" in scr/data folder and add to this file test data by previous schema, but now it will be 30 records with additiotal requirement:
Expanded statuses (for example: Returned, On Hold, Payment Error, Delayed).
Boundary totals (0, very large, and a few negative values for negative testing).
A small set of invalid entries (missing fields or wrong data types).
The new contact and item fields populated with realistic values."
Observations:
  - Added new statuses to mirror production states.
  - Introduced 3 invalid rows for validation testing.
  - Totals include edge boundaries (-200, 0, 9999999.99).
  - Each record now includes contact details and an items array.
  - The file stays schema-consistent for valid rows and clearly marks invalid ones.

  ## Chapter 3 – Data Masking and Validation
Prompt used:
"Mask PII in the dataset:

Replace customerName, email, and phoneNumber with synthetic but realistic values.
Keep orderId, status, totalAmount, and items unchanged.
Preserve types and overall structure.
Output as JSON in the same schema but save result to new file "customer-orders-chapter-3-masked.json" in src/data folder."
Checks performed:
- All masked fields preserve type and basic format.
- No record lost required keys.
- items arrays are intact with expected fields.
- Validation confirmed schema consistency.

## Chapter 4 - Integrating AI-Generated Data
 3 failed
    src\tests\post-echo.spec.ts:10:7 › Echo validates order 22 (isValid=undefined)
    src\tests\post-echo.spec.ts:10:7 › Echo validates order 23 (isValid=undefined)
    src\tests\post-echo.spec.ts:10:7 › Echo validates order 24 (isValid=undefined)
  27 passed

## Chapter 5 - Validation Metrics
Total tests: 30
Passed: 27
Failed: 3
Pass rate: 90%
Failed record IDs: [22, 23, 24]
Failure reasons:
- Missing totalAmount
- Missing phone number
- Missing items
 Next Steps:
Three records failed due to missing fields — update prompt constraints