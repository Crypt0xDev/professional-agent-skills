---
name: infrastructure-as-code
description: Designs, reviews and safely changes infrastructure defined in Terraform or OpenTofu, with remote state, small modules, plan review and drift control. Use when creating or editing .tf files, structuring environments, importing resources made by hand, reading a plan, fixing state or drift, or adding infrastructure to CI. For the choice of hosting use devops-engineer; for images use containers-and-docker.
license: MIT
metadata:
  author: Crypt0xDev
  version: 1.0.0
  layer: domain
---

# Infrastructure as Code

## Overview

Code describes the infrastructure, state records what exists, and the plan is the difference. The plan is the safety device: nobody applies a change they have not read. Commands below use `terraform`; OpenTofu uses the same ones with `tofu`.

## When to Use

- Creating or changing `.tf` files, modules or environments
- Reviewing a plan, above all one that destroys or replaces
- Bringing resources created by hand under control
- State locks, drift, or infrastructure in CI

**When NOT to use:** one small app on a managed platform, where a console and a short document are enough (`devops-engineer`), or a throwaway experiment.

## Hard rules

1. **Never run `apply`, `destroy`, `import`, `state rm`, `state mv` or `force-unlock` without explicit approval** for that environment. `fmt`, `validate` and `plan` are the normal limit.
2. **Apply the plan that was reviewed**: `plan -out=tfplan`, then `apply tfplan`.
3. **State is sensitive.** It can hold passwords in plain text, even for variables marked `sensitive`. Keep it in an encrypted remote backend with locking and versioning, never in git. Plan files are sensitive too.
4. **No long-lived cloud keys in CI.** Use short-lived credentials through OIDC.

## Process

1. **Look first.** Backend, provider versions, workspace, environment, and whether the current plan is already clean. Existing drift must not hide inside a new change.
2. **Make the smallest change** that meets the need. Refactors and behavior changes go in separate pull requests.
3. **Check:** `terraform fmt -check -recursive`, `terraform validate`, a linter and a security scan if the project has them.
4. **Plan and read every resource.**
5. **Get approval, apply, verify** the real service, then plan again and expect no changes.

## Reading a plan

| Symbol | Meaning | What to do |
|---|---|---|
| `+` | Create | Check name, size, cost and exposure |
| `~` | Update in place | Check for a restart or interruption |
| `-` | Destroy | Stop and confirm it is intended |
| `-/+` or `+/-` | Replace | Find `# forces replacement`; treat it as data loss for anything with state |

Look closely at databases, disks, DNS, identity policies, network rules and anything open to `0.0.0.0/0`. A summary such as "2 to destroy" is never enough; name the resources.

## Design

- **One state per environment and per area that changes separately.** Networks, data and applications have different risk, so do not share one state.
- **Directories for environments** (`envs/prod`, `envs/staging`) that call shared modules. CLI workspaces are weak isolation for production.
- **Write a module on the second or third real use**, with few inputs. A module that wraps a single resource adds only indirection.
- **`for_each` with stable keys** rather than `count` over a list: removing one item from the middle of a list shifts the rest and can recreate them.
- **Pin versions** and commit `.terraform.lock.hcl`.
- **Protect stateful resources** with `prevent_destroy` and the provider's own deletion protection. `prevent_destroy` does not help if the whole block is removed from the code.

Examples: [Terraform patterns](references/terraform-patterns.md).

## Rename, import and drift

- **Rename or move into a module:** add a `moved` block so the plan shows a move, not a destroy and create.
- **Existing resource:** use an `import` block and adjust the code until the plan has no unexpected change.
- **Drift:** find out who changed it and why. Then either adopt the change in code or let the next apply revert it. Do not silence it with `ignore_changes` unless another system really owns that field.
- **Lock left behind:** confirm that no run is active before anyone unlocks.

## Common Rationalizations

| Rationalization | Reality |
|---|---|
| "I'll fix it in the console, it's faster" | The next apply reverts it, or fails |
| "The plan is long, it is probably fine" | Long plans hide the one replacement that matters; split the change |
| "`-target` gets us unblocked" | It leaves a partial state; keep it for emergencies and run a full plan after |

## Verification

- [ ] Format and validation pass; provider versions are pinned and locked
- [ ] The plan was read in full, and every destroy or replace is named and approved
- [ ] State is remote, encrypted, locked and recoverable
- [ ] No secret appears in code, plan output or CI logs
- [ ] Stateful resources have deletion protection and a tested backup
- [ ] After apply, a new plan shows no changes and the service works
- [ ] Expected cost was stated for new billable resources

## Example

**Request:** "I moved our production Postgres into a module without changing any settings. The plan was clean before. Now it says: `aws_db_instance.main will be destroyed`, `module.database.aws_db_instance.main will be created`, `Plan: 1 to add, 0 to change, 1 to destroy`. Safe to apply?"

**Approach:** Stop: this plan destroys the production database and creates an empty one. Only the resource address changed, so a `moved` block fits. Keep the pull request to the move alone, and do not apply without explicit approval for production.

**Result:** Do not apply. Add this to the root module:

```hcl
moved {
  from = aws_db_instance.main
  to   = module.database.aws_db_instance.main
}
```

Then check and save a new plan:

```bash
terraform fmt -check -recursive
terraform validate
terraform plan -out=tfplan
```

**Approve only if** the plan reports `aws_db_instance.main` has moved to `module.database.aws_db_instance.main`, with 0 to add, 0 to change, 0 to destroy. Any other difference means the module changed a setting; fix it first.

**After approval:** confirm a tested backup and deletion protection, run `terraform apply tfplan`, check that the application connects, then plan again and expect no changes. Keep `tfplan` out of git.
