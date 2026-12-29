# AppSec Demo

A tiny Node.js Express web app serving a single HTML page on port `3000`, built to practise an end-to-end Application Security (DevSecOps) workflow.

## How the pipeline works
1. All work happens on a feature branch (never directly on `main`).
2. A Pull Request targeting `main` triggers automated GitHub Actions checks.
3. **Branch protection** blocks merging unless required checks pass and a review is approved.

## Security tools in this repo
| Layer | Tool | What it checks |
| :--- | :--- | :--- |
| Secrets | GitHub Secret Protection & Push protection | Blocks supported leaked keys on push and monitors repo history |
| SCA | Dependabot | Vulnerable npm packages and GitHub Actions; opens fix PRs |
| Container & FS | Trivy (pinned by commit SHA `v0.36.0`) | OS and library CVEs; fails on `HIGH` and `CRITICAL` |
| SAST | CodeQL | Insecure coding patterns in JS and GitHub Actions YAML |

## How to read a finding
Check: **Package/Library**, **CVE ID**, **Severity**, **Installed Version**, **Fixed Version**, and whether the issue is in **your app** (`app/`) or the **base image** (`alpine` / `npm` internals).

## Run locally with Docker
```bash
docker build -t appsec-demo .
docker run -p 3000:3000 appsec-demo
