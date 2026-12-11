# Security

Report vulnerabilities to `[SECURITY CONTACT — owner to provide]`, not in public issues.

This is a static marketing site: no accounts, no customer data, no money. Security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy) are set in `next.config.ts`; the CSP applies to production builds. No third-party scripts are loaded. The platform's full security baseline is in the platform repo's `SECURITY.md`.
