#!/usr/bin/env node
// ============================================================
// Pre-deploy verification for CJE Hub.   Run:  npm run verify
//
//  1. TypeScript check (no emit)
//  2. Copy rules on client-facing Brand Strategy files:
//     no em dashes, no en dashes, no pictograph emojis
//  3. API auth audit: flags routes that use the service-role
//     client with no auth check (warning only)
//  4. Production build (same as Vercel runs)
//
// Exit code is non-zero if 1, 2 or 4 fail.
// ============================================================

import { execSync } from 'node:child_process'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = process.cwd()
let failed = false

function walk(dir, exts, out = []) {
  let entries = []
  try { entries = readdirSync(dir) } catch { return out }
  for (const name of entries) {
    if (name === 'node_modules' || name.startsWith('.')) continue
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p, exts, out)
    else if (exts.some((e) => p.endsWith(e))) out.push(p)
  }
  return out
}

function step(title, fn) {
  process.stdout.write(`\n▸ ${title}\n`)
  try {
    fn()
  } catch (e) {
    failed = true
    console.error(`  ✗ ${title} failed${e?.message ? `: ${e.message.split('\n')[0]}` : ''}`)
  }
}

// ---------- 1. TypeScript ----------
step('TypeScript', () => {
  execSync('npx tsc --noEmit', { stdio: 'inherit' })
  console.log('  ✓ No type errors')
})

// ---------- 2. Copy rules ----------
step('Client-facing copy rules (Brand Strategy)', () => {
  const files = [
    ...walk(join(root, 'lib/brand-strategy'), ['.ts', '.tsx']),
    ...walk(join(root, 'components/brand-strategy'), ['.ts', '.tsx']),
    ...walk(join(root, 'app/brand-strategy'), ['.ts', '.tsx']),
  ]
  const problems = []
  const emoji = /\p{Extended_Pictographic}/u
  for (const f of files) {
    readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
      if (line.includes('—')) problems.push(`${relative(root, f)}:${i + 1} em dash`)
      if (line.includes('–')) problems.push(`${relative(root, f)}:${i + 1} en dash`)
      if (emoji.test(line)) problems.push(`${relative(root, f)}:${i + 1} emoji`)
    })
  }
  if (problems.length) {
    problems.forEach((p) => console.error(`  ✗ ${p}`))
    throw new Error(`${problems.length} copy issue(s)`)
  }
  console.log(`  ✓ ${files.length} files clean`)
})

// ---------- 3. API auth audit (warning) ----------
step('API auth audit (warning only)', () => {
  const routes = walk(join(root, 'app/api'), ['route.ts'])
  const authMarkers = /auth\.getUser|requireAdmin|isValidToken|checkRateLimit|webhooks\.constructEvent|verify-password/
  const open = routes.filter((f) => {
    const src = readFileSync(f, 'utf8')
    return src.includes('createServiceClient') && !authMarkers.test(src)
  })
  if (open.length) {
    console.warn(`  ! ${open.length} route(s) use the service role key with no auth check:`)
    open.forEach((f) => console.warn(`    - ${relative(root, f)}`))
  } else {
    console.log('  ✓ Every service-role route has an auth or token check')
  }
})

// ---------- 4. Build ----------
step('Production build', () => {
  execSync('npx next build', { stdio: 'inherit' })
  console.log('  ✓ Build succeeded')
})

console.log(failed ? '\n✗ Verification FAILED. Fix the items above before deploying.\n' : '\n✓ Ready to deploy.\n')
process.exit(failed ? 1 : 0)
