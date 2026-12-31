import { execFileSync } from 'node:child_process'

const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit' })

// 1) keep versions aligned
run('node', ['./scripts/sync-scoped-package.mjs'])

// 2) publish official package (unscoped)
run('bun', ['publish', '--access', 'public'])

// 3) publish deprecated scoped shim
run('bun', ['publish', '--cwd', './packages/scoped', '--access', 'public'])

// 4) mark the scoped shim as deprecated for this version
run('node', ['./scripts/deprecate-scoped.mjs'])
