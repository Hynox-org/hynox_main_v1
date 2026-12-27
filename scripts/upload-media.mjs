#!/usr/bin/env node
import { existsSync } from 'node:fs'
import { readdir, readFile, rm, stat, unlink } from 'node:fs/promises'
import { extname, join, relative, resolve } from 'node:path'

const DEFAULT_STAGING_DIR =
  '/Users/vinoth/.gemini/antigravity/brain/9fa2b5e6-55d9-44d7-ac52-f0a724806075/scratch/media-staging'

const MIME_TYPES = {
  '.mp4': 'video/mp4',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
}

// Original files in public/ replaced by the migrated & normalized Supabase objects.
const MIGRATED_PUBLIC_FILES = [
  'hero section-video.mp4',
  'review-video.mp4',
  'Temple city.mp4',
  'promotional video1.mp4',
  'promotional video2.mp4',
  'product photography.mp4',
  'Reel.mp4',
  'media-previews/hero section-video.jpg',
  'media-previews/review-video.jpg',
  'media-previews/Temple city.jpg',
  'media-previews/promotional video1.jpg',
  'media-previews/promotional video2.jpg',
  'media-previews/product photography.jpg',
  'media-previews/Reel.jpg',
  'img1.png',
  'img2.jpg',
  'img3.jpg',
  'img4.png',
  'img5.png',
  'JpApp_works.png',
  'graaps_web.png',
  'team3_web.png',
  'aharraa_web.png',
  'about-reference/brand-flatlay.jpg',
  'company-reference/team-01.jpg',
  'company-reference/team-02.jpg',
  'company-reference/team-03.jpg',
  'company-reference/team-04.jpg',
  'company-reference/team-05.jpg',
  'company-reference/team-06.jpg',
]

async function loadEnvLocal() {
  const envPath = resolve(process.cwd(), '.env.local')
  if (!existsSync(envPath)) return
  const raw = await readFile(envPath, 'utf8')
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let val = trimmed.slice(eq + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    if (!process.env[key]) process.env[key] = val
  }
}

function parseArgs(argv) {
  let dir = DEFAULT_STAGING_DIR
  let dryRun = false
  let cleanPublic = false
  let cleanImages = false
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--dir' && argv[i + 1]) {
      dir = resolve(argv[++i])
    } else if (argv[i] === '--dry-run') {
      dryRun = true
    } else if (argv[i] === '--clean-public') {
      cleanPublic = true
    } else if (argv[i] === '--clean-images') {
      cleanImages = true
    }
  }
  return { dir, dryRun, cleanPublic, cleanImages }
}

async function walkFiles(rootDir) {
  const results = []
  async function walk(current) {
    const entries = await readdir(current, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue
      const full = join(current, entry.name)
      if (entry.isDirectory()) {
        await walk(full)
      } else if (entry.isFile()) {
        results.push(full)
      }
    }
  }
  await walk(rootDir)
  return results.sort()
}

async function uploadObject({ supabaseUrl, serviceRoleKey, bucket, objectPath, filePath, contentType }) {
  const body = await readFile(filePath)
  const encodedPath = objectPath.split('/').map(encodeURIComponent).join('/')
  const endpoint = `${supabaseUrl}/storage/v1/object/${encodeURIComponent(bucket)}/${encodedPath}`

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${serviceRoleKey}`,
      apikey: serviceRoleKey,
      'Content-Type': contentType,
      'cache-control': 'public, max-age=31536000, immutable',
      'x-upsert': 'true',
    },
    body,
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`HTTP ${res.status} uploading ${objectPath}: ${text}`)
  }
}

async function main() {
  await loadEnvLocal()
  const { dir, dryRun, cleanPublic, cleanImages } = parseArgs(process.argv.slice(2))

  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://cyfiomuqbmgdoajjlxkx.supabase.co').replace(/\/+$/, '')
  const bucket = process.env.SUPABASE_BUCKET || 'hynox_main'
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!existsSync(dir)) {
    console.error(`Staging directory not found: ${dir}`)
    process.exit(1)
  }

  const files = await walkFiles(dir)
  if (files.length === 0) {
    console.error(`No files found in ${dir}`)
    process.exit(1)
  }

  if (!dryRun && !serviceRoleKey) {
    console.error(
      'Missing SUPABASE_SERVICE_ROLE_KEY.\n' +
        'Add SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key> to .env.local (from Supabase Dashboard -> Project Settings -> API) and re-run.'
    )
    process.exit(1)
  }

  let totalBytes = 0
  let failures = 0

  for (const filePath of files) {
    const objectPath = relative(dir, filePath).replace(/\\/g, '/')
    const ext = extname(filePath).toLowerCase()
    const contentType = MIME_TYPES[ext] || 'application/octet-stream'
    const { size } = await stat(filePath)
    totalBytes += size
    const sizeMb = (size / 1048576).toFixed(2)

    if (dryRun) {
      console.log(`[dry-run] ${objectPath} (${sizeMb} MB, ${contentType})`)
      continue
    }

    try {
      await uploadObject({ supabaseUrl, serviceRoleKey, bucket, objectPath, filePath, contentType })
      console.log(`[ok] ${objectPath} (${sizeMb} MB)`)
    } catch (err) {
      failures++
      console.error(`[fail] ${objectPath}:`, err instanceof Error ? err.message : err)
    }
  }

  console.log(`\nSummary: ${files.length} files (${(totalBytes / 1048576).toFixed(2)} MB total), ${failures} failed.`)

  if (failures > 0) process.exit(1)

  if (!dryRun && cleanPublic) {
    let removed = 0
    for (const rel of MIGRATED_PUBLIC_FILES) {
      const target = resolve(process.cwd(), 'public', rel)
      if (existsSync(target)) {
        await unlink(target)
        removed++
      }
    }
    console.log(`Cleaned ${removed} migrated files from public/.`)
  }

  if (!dryRun && cleanImages) {
    for (const dirName of ['images', 'case-studies']) {
      const targetDir = resolve(process.cwd(), 'public', dirName)
      if (existsSync(targetDir)) {
        await rm(targetDir, { recursive: true, force: true })
        console.log(`Removed public/${dirName}/.`)
      }
    }
    const heroFile = resolve(process.cwd(), 'public', 'performance-marketing-hero.png')
    if (existsSync(heroFile)) {
      await unlink(heroFile)
      console.log('Removed public/performance-marketing-hero.png.')
    }
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
