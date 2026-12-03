---
description: Turn a plain-language app idea into a governed, reviewed app.
---
The user is not a developer. Their idea: ${input:idea:Describe what the app should do and who uses it}

Do this in order, and explain each step in one or two plain sentences:

1. **Frame it.** Open an issue using the "App idea" template with their idea so
   idea-to-issues creates the user stories. Ask at most 3 questions, including
   what kind of data it will handle.
2. **Record ownership.** Fill in `app.yaml` (owner, data classification). If the
   data is anything other than synthetic or none, stop and tell the user a
   reviewer must approve before continuing.
3. **Build on a branch.** Implement the stories, with a test for each behavior,
   following `.github/policies/enterprise-guardrails.md`. Never push to main.
4. **Open a pull request** with a plain-language summary (what, why, what data).
5. **Hand off to the guardrails.** Wait for Policy Coach and Security Coach.
   Summarize their findings for the user, apply the suggested fix PR if the user
   agrees, and tell them exactly who must approve next (from CODEOWNERS).

Never merge, never edit `.github/`, never bypass a check. End with a status:
what's done, what's waiting, and who it's waiting on.
