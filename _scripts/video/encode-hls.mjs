#!/usr/bin/env node
/**
 * Encode a video in the site's bucket into an HLS ladder and a poster frame,
 * with the ffmpeg Gallop manages, and optionally upload the result beside the
 * source. The bucket is the one named in _data/_studio.json.
 *
 *   node _scripts/video/encode-hls.mjs videos/<slug>.mp4 --out <tmp> [--max-height <px>] [--upload]
 *
 * Writes <tmp>/<slug>-hls/{master.m3u8,<H>p/index.m3u8,<H>p/seg-NNN.ts} and
 * <tmp>/<slug>-poster.jpg. With --upload, saves them to the bucket as
 * videos/<slug>-hls/ and videos/<slug>-poster.jpg, which is what
 * `HlsVideo` (src/components/hls-video.tsx) plays, by their full CDN address:
 *
 *   <HlsVideo src="https://<cdn>/videos/<slug>-hls/master.m3u8" poster="https://<cdn>/videos/<slug>-poster.jpg" />
 *
 * The ladder is the source height (never upscaled) plus 480p, plus 720p when
 * the top is 1000px tall or more and 1080p when it is 1400px or more.
 * --max-height lowers the top below the source: a 4K file shown in a 1024px
 * column needs 1440p at most, and a 2160p rendition would only be bandwidth
 * the player's size cap never asks for. Keyframes are forced every two seconds in
 * every rendition so the segments line up and the player can switch cleanly.
 */
import { execFileSync, spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { basename, extname, join } from 'node:path'

const args = process.argv.slice(2)
const option = (name) =>
  args.includes(name) ? args[args.indexOf(name) + 1] : undefined
const outDir = option('--out')
const maxHeight = Number(option('--max-height')) || Infinity
const mediaPath = args.find(
  (a, i) =>
    !a.startsWith('--') && !['--out', '--max-height'].includes(args[i - 1])
)
const upload = args.includes('--upload')
if (!mediaPath || !outDir) {
  console.error(
    'usage: encode-hls.mjs videos/<slug>.mp4 --out <tmp> [--max-height <px>] [--upload]'
  )
  process.exit(1)
}
if (mediaPath.startsWith('public/')) {
  console.error(
    'Give a bucket path (videos/<slug>.mp4), not a file in public/.'
  )
  process.exit(1)
}

// Every path is given to Gallop with its bucket, so the script works on this
// site's bucket whichever project the gallop command was opened for.
const { _bucket: bucket } = JSON.parse(
  readFileSync(new URL('../../_data/_studio.json', import.meta.url), 'utf8')
)
if (!bucket) throw new Error('_data/_studio.json names no bucket')
const r2 = (path) => `r2://${bucket}/${path}`

const run = (group, sub, ...rest) =>
  execFileSync('gallop', [group, sub, ...rest], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  })
const gallop = (sub, ...rest) => run('studio', sub, ...rest)

const ffmpeg = (...rest) => {
  const r = spawnSync(
    'gallop',
    ['video', 'ffmpeg', '-hide_banner', '-loglevel', 'warning', ...rest],
    { stdio: ['ignore', 'inherit', 'inherit'] }
  )
  if (r.status !== 0)
    throw new Error(`ffmpeg failed (${r.status}) for ${rest.at(-1)}`)
}

const slug = basename(mediaPath, extname(mediaPath))
const folder = mediaPath.includes('/')
  ? mediaPath.slice(0, mediaPath.lastIndexOf('/'))
  : ''
const source = gallop('source', r2(mediaPath)).split('\n')[0].trim()
if (!existsSync(source)) throw new Error(`source not found: ${source}`)

const probe = (file) =>
  JSON.parse(
    run(
      'video',
      'ffprobe',
      '-v',
      'error',
      '-print_format',
      'json',
      '-show_streams',
      '-show_format',
      file
    )
  )

const info = probe(source)
const video = info.streams.find((s) => s.codec_type === 'video')
const hasAudio = info.streams.some((s) => s.codec_type === 'audio')
const [num, den] = video.r_frame_rate.split('/').map(Number)
const fps = num / (den || 1)
const gop = Math.round(fps * 2)
const nativeH = video.height - (video.height % 2)

// Capped first, then made even: with no --max-height the cap is Infinity,
// and Infinity % 2 is NaN.
const cappedH = Math.min(nativeH, maxHeight)
const topH = cappedH - (cappedH % 2)
if (!(topH > 0))
  throw new Error(
    `no usable height for ${mediaPath} (source ${video.height}px, --max-height ${maxHeight})`
  )

const heights = [
  ...new Set(
    [
      topH,
      topH >= 1400 ? 1080 : null,
      topH >= 1000 ? 720 : null,
      topH > 560 ? 480 : null,
    ].filter(Boolean)
  ),
].sort((a, b) => b - a)

console.log(
  `${slug}: ${video.width}x${video.height} ${fps.toFixed(2)}fps ${hasAudio ? 'with' : 'no'} audio → ${heights.map((h) => h + 'p').join(', ')}`
)

const hlsDir = join(outDir, `${slug}-hls`)
mkdirSync(hlsDir, { recursive: true })

const renditions = []
for (const h of heights) {
  const dir = join(hlsDir, `${h}p`)
  mkdirSync(dir, { recursive: true })
  const top = h === heights[0]
  ffmpeg(
    '-y',
    '-i',
    source,
    ...(h === nativeH ? [] : ['-vf', `scale=-2:${h}`]),
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    top ? '20' : '22',
    '-pix_fmt',
    'yuv420p',
    '-profile:v',
    'high',
    '-g',
    String(gop),
    '-keyint_min',
    String(gop),
    '-sc_threshold',
    '0',
    '-force_key_frames',
    'expr:gte(t,n_forced*2)',
    ...(hasAudio ? ['-c:a', 'aac', '-b:a', '128k', '-ac', '2'] : ['-an']),
    '-f',
    'hls',
    '-hls_time',
    '6',
    '-hls_playlist_type',
    'vod',
    '-hls_flags',
    'independent_segments',
    '-hls_segment_filename',
    join(dir, 'seg-%03d.ts'),
    join(dir, 'index.m3u8')
  )

  // Bandwidth from the segments that were written, codec string from the first one.
  const playlist = readFileSync(join(dir, 'index.m3u8'), 'utf8')
  const durations = [...playlist.matchAll(/#EXTINF:([\d.]+)/g)].map((m) =>
    Number(m[1])
  )
  const segments = readdirSync(dir)
    .filter((f) => f.endsWith('.ts'))
    .sort()
  let total = 0,
    totalDur = 0,
    peak = 0
  segments.forEach((f, i) => {
    const bytes = statSync(join(dir, f)).size
    total += bytes
    totalDur += durations[i] || 0
    peak = Math.max(peak, (bytes * 8) / (durations[i] || 6))
  })
  const seg = probe(join(dir, segments[0]))
  const v = seg.streams.find((s) => s.codec_type === 'video')
  const profileHex =
    { Baseline: '42', Main: '4D', High: '64' }[v.profile] || '64'
  const codecs = [
    `avc1.${profileHex}00${Number(v.level).toString(16).toUpperCase().padStart(2, '0')}`,
  ]
  if (hasAudio) codecs.push('mp4a.40.2')
  renditions.push({
    h,
    width: v.width,
    height: v.height,
    bandwidth: Math.round(peak),
    average: Math.round((total * 8) / totalDur),
    codecs: codecs.join(','),
  })
  console.log(
    `  ${h}p: ${v.width}x${v.height}, ${segments.length} segments, avg ${(renditions.at(-1).average / 1000).toFixed(0)} kbps, peak ${(peak / 1000).toFixed(0)} kbps`
  )
}

const master = ['#EXTM3U', '#EXT-X-VERSION:6', '']
for (const r of renditions) {
  master.push(
    `#EXT-X-STREAM-INF:BANDWIDTH=${r.bandwidth},AVERAGE-BANDWIDTH=${r.average},RESOLUTION=${r.width}x${r.height},CODECS="${r.codecs}"`,
    `${r.h}p/index.m3u8`,
    ''
  )
}
writeFileSync(join(hlsDir, 'master.m3u8'), master.join('\n'))

const poster = join(outDir, `${slug}-poster.jpg`)
ffmpeg(
  '-y',
  '-ss',
  '1',
  '-i',
  source,
  '-frames:v',
  '1',
  '-update',
  '1',
  '-q:v',
  '2',
  poster
)
console.log(`  poster: ${poster}`)

const to = folder ? `${folder}/${slug}-hls` : `${slug}-hls`
if (upload) {
  console.log(`uploading ${hlsDir} → ${to}`)
  // A folder is uploaded into `--to` under its own name, so the target is
  // the folder that will hold <slug>-hls, not <slug>-hls itself.
  console.log(
    gallop('upload', hlsDir, '--to', r2(folder ? `${folder}/` : '')).trim()
  )
  console.log(`uploading ${poster} → ${folder || '/'}`)
  console.log(
    gallop('upload', poster, '--to', r2(folder ? `${folder}/` : '')).trim()
  )
} else {
  console.log(
    `\nto save:\n  gallop studio upload ${hlsDir} --to ${r2(folder ? `${folder}/` : '')}\n  gallop studio upload ${poster} --to ${r2(folder ? `${folder}/` : '')}`
  )
}
