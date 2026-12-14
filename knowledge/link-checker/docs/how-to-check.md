Source: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status · Retrieved 2026-12-14

# Checking links
- 2xx = OK. 3xx = OK if the final page loads (report the redirect). 404/410 = BROKEN. 401/403 may be a login wall: report "CHECK BY HAND".
- 429/5xx: retry once later; if still failing report "FLAKY".
- Never follow links that need login, never submit forms.
