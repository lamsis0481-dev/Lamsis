# CLAUDE.md — AI Assistant Guide for Lamsis

This file provides context, conventions, and workflows for AI assistants (Claude and others) working in this repository.

---

## Repository Overview

- **Repository:** `lamsis0481-dev/Lamsis`
- **Branch strategy:** Feature branches prefixed with `claude/` for AI-driven development sessions
- **Current state:** Repository initialized; awaiting initial project setup

---

## Git Workflow

### Branching

- Default branch: `main` (or `master` — update this once established)
- AI development branches follow the pattern: `claude/<description>-<SESSION_ID>`
- Never push directly to `main` without a pull request

### Commit Messages

Write clear, imperative commit messages:

```
Add user authentication middleware
Fix null pointer in payment processor
Refactor database connection pooling
```

- Start with a capital verb: Add, Fix, Refactor, Update, Remove, Move
- Keep the subject line under 72 characters
- Add a body if the change needs explanation (separated by a blank line)

### Push Protocol

Always push with tracking:

```bash
git push -u origin <branch-name>
```

Branch names must start with `claude/` for AI-driven sessions. Retry on network failures with exponential backoff (2s, 4s, 8s, 16s — max 4 retries).

---

## Development Conventions

> **Note:** This section should be updated when the project stack is established.

### General Rules

- Read files before editing them — never guess at file contents
- Prefer editing existing files over creating new ones
- Do not add unnecessary comments, docstrings, or type annotations to unchanged code
- Do not over-engineer: build the minimum needed to satisfy requirements
- Delete dead code rather than commenting it out

### Code Quality

- Keep functions small and single-purpose
- Avoid deep nesting; prefer early returns
- Do not introduce security vulnerabilities (SQL injection, XSS, command injection, etc.)
- Validate input only at system boundaries (user input, external APIs)

---

## Project Structure

> **To be documented** once source code is added. Update this section with:
> - Source directory layout
> - Entry points
> - Key modules and their responsibilities
> - Data flow / architecture diagram (if applicable)

Expected structure (update as the project grows):

```
Lamsis/
├── CLAUDE.md          # This file
├── README.md          # Human-facing project documentation
├── src/               # Source code
├── tests/             # Test suite
├── docs/              # Additional documentation
└── .github/           # CI/CD workflows (if using GitHub)
```

---

## Running the Project

This repository currently hosts a static Chinese learning site for steel metallurgy.

```bash
# No install step
python3 -m http.server 8000 --bind 127.0.0.1
# Open http://127.0.0.1:8000/
```

Entry point: `index.html`. Content lives in `js/data.js`, navigation in `js/app.js`.

---

## Testing

> **To be documented.** Once a test framework is chosen, document:
> - How to run all tests
> - How to run a single test file
> - Coverage requirements
> - Where test fixtures live

---

## Linting and Formatting

> **To be documented.** Once linters/formatters are configured, document:
> - How to run the linter
> - How to auto-format code
> - Whether these run as pre-commit hooks

---

## Environment Setup

> **To be documented.** Once environment variables or configuration is required:
> - List all required environment variables
> - Note any `.env.example` file to copy
> - Document any external service dependencies (databases, APIs, etc.)

---

## CI/CD

> **To be documented.** Once CI/CD is configured, document:
> - Which workflows exist and what they do
> - When deployments are triggered
> - How to check build status

---

## AI Assistant Notes

When working in this repository as an AI assistant:

1. **Check this file first** for project-specific conventions
2. **Read files before editing** — never assume file contents
3. **Stay on the designated branch** — match the `claude/<description>-<SESSION_ID>` pattern
4. **Commit frequently** with clear messages as work progresses
5. **Do not push to `main`** — always use a feature branch
6. **Update this file** when new conventions, structures, or workflows are established so future sessions inherit the context
7. **Keep changes minimal** — only modify what is needed for the current task
8. **Ask before destructive actions** — deleting files/branches, force-pushing, dropping data

---

*Last updated: 2026-03-22*
