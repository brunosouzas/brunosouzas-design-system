Plan
E1 Repository: <path or name>
E2 Stack: <...> | Spec: <tool | none> | Base: <branch> | Approver: <who> | Checks: <commands>
E3 Size: <small | spec>: <why, one line>
E4 Card: <id> | none: <why>
E5 Consumers: <repositories> | none
E6 Merge: level <0-2>
E9 Docs: <surface -> what changes in it>; old names to search: <...> | none: <why>

What changed: <behaviour, plain words>
Spec: <change name, scenarios covered> | no spec: <why>
S1 Checks: <command -> result>; not run: <which, why>
S2 Review: <rounds, fixed, rejected and why> | not done: <why>

<!-- S3: one line per documentation surface this change affects (the `Docs:` line of AGENTS.md).
Each line is one of:
  - <surface>: updated: <paths changed in this pull request>
  - <surface>: n/a: <reason>
  - <surface>: after merge: <where outside the repository, what>
  - <surface>: card: <id>, <owner>
A surface name has no colon. Replace every placeholder. -->

S3 Docs:
- <surface>: <updated: paths | n/a: reason>

S4 Preview: <URL, screenshots or stills> | n/a: <why>
S5 Merge: level <0-2> | approver
Decisions taken: <choices made without the approver>
Questions: <only what needs the approver> | none

<the tracker's closing line, when there is a card>
