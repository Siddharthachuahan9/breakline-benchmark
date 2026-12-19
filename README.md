# Breakline Benchmark Suite

Standard benchmark repository for evaluating **Breakline** across all 4 detection categories:

1. **OSV.dev CVEs & Usage-Aware Remediation:**
   - `axios@1.6.0` (actively used, safe minor bump → `AUTO_PR_UPGRADE`)
   - `lodash@4.17.15` (unused in codebase → `AUTO_PR_REMOVE`)
   - `jsonwebtoken@8.5.1` (actively used in auth, major bump `8 -> 9` → `SKIP_AUTO_PR`)
   - `urllib3==1.26.15` (Python PyPI ecosystem CVE)
2. **AI Model Deprecations & Cost Savings:**
   - Runs on `claude-3-5-sonnet-20240620`, `claude-3-opus-20240229`, `gpt-4-turbo-preview`, `text-embedding-ada-002`, and `gemini-1.5-pro`.
3. **Third-Party APIs:**
   - Stripe `/v1/charges`, Razorpay `api.razorpay.com`, SendGrid `api.sendgrid.com`, Crustdata `api.crustdata.com`.
4. **Stale Docs:**
   - This README intentionally references deprecated models and `/v1/charges`.
