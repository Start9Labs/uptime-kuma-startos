# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep writing the root CA into `main` for `NODE_EXTRA_CA_CERTS`.** A subcontainer cannot bind-mount the host copy, and the root is the third element of the generated fullchain, not the first.
- **Clear `.migrating-v2` from the migration health check, never from the `2.4.0:1` migration.** Only the running app can tell the v1→v2 database conversion has finished, and a restart mid-conversion corrupts the database.
