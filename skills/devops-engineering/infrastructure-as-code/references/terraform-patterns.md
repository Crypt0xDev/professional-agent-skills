# Terraform patterns

Examples use AWS for illustration; the ideas apply to any provider. Check the pinned provider's documentation for argument names.

## Layout

```
infra/
  modules/
    service/        main.tf  variables.tf  outputs.tf
  envs/
    staging/        main.tf  backend.tf  terraform.tfvars
    prod/           main.tf  backend.tf  terraform.tfvars
```

## Versions and backend

```hcl
terraform {
  required_version = "~> 1.10"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
  backend "s3" {
    bucket       = "example-tfstate"
    key          = "prod/app.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
}
```

`use_lockfile` (native S3 locking) needs Terraform 1.10 or later. Older setups use a DynamoDB table. Turn on bucket versioning so an earlier state can be recovered.

## Validated inputs

```hcl
variable "environment" {
  type        = string
  description = "Deployment environment."
  validation {
    condition     = contains(["staging", "prod"], var.environment)
    error_message = "Use staging or prod."
  }
}
```

## Stable keys

```hcl
resource "aws_sqs_queue" "this" {
  for_each = toset(["emails", "invoices"])
  name     = "${var.environment}-${each.key}"
}
```

## Protecting data

```hcl
resource "aws_db_instance" "main" {
  # engine, size and network arguments omitted
  deletion_protection       = true
  skip_final_snapshot       = false
  final_snapshot_identifier = "${var.environment}-main-final"
  lifecycle { prevent_destroy = true }
}
```

## Moving and importing without recreating

```hcl
moved {
  from = aws_sqs_queue.emails
  to   = aws_sqs_queue.this["emails"]
}

import {
  to = aws_s3_bucket.assets
  id = "example-assets-bucket"
}
```

`terraform plan -generate-config-out=generated.tf` drafts code for imported resources; review it before keeping it.

## CI flow

1. Pull request: `fmt -check`, `validate`, scan, `plan`, and the plan summary posted for review.
2. Merge: a protected environment requires approval and applies the saved plan. If the state changed since the plan, Terraform rejects it; make a new plan.
3. Schedule: `plan -detailed-exitcode` detects drift (0 no changes, 1 error, 2 changes).

Posted plans can show sensitive values; restrict who can read them.

## Sources

- Terraform language: https://developer.hashicorp.com/terraform/language
- S3 backend: https://developer.hashicorp.com/terraform/language/backend/s3
- OpenTofu documentation: https://opentofu.org/docs/
