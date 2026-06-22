/**
 * Pre-download Hunyuan3D model weights for bundling with PhreeDee.
 * Run: node scripts/bundle-models.mjs
 *
 * Downloads from HuggingFace: tencent/Hunyuan3D-2mini
 * Output: resources/bundled-models/
 */
import { mkdirSync, existsSync, writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const modelsDir = join(root, 'resources', 'bundled-models')

// Model variants to bundle
const MODELS = [
  // Low VRAM
  {
    id: 'lcm-sd-txt2img',
    repo: 'runwayml/stable-diffusion-v1-5',
    subfolder: '',
    patterns: ['**/*'],
  },
  {
    id: 'hunyuan3d-mini',
    repo: 'tencent/Hunyuan3D-2mini',
    subfolder: 'hunyuan3d-dit-v2-mini',
    patterns: ['hunyuan3d-dit-v2-mini/**'],
  },
  {
    id: 'hunyuan3d-mini-turbo',
    repo: 'tencent/Hunyuan3D-2mini',
    subfolder: 'hunyuan3d-dit-v2-mini-turbo',
    patterns: ['hunyuan3d-dit-v2-mini-turbo/**'],
  },
  {
    id: 'hunyuan3d-mini-fast',
    repo: 'tencent/Hunyuan3D-2mini',
    subfolder: 'hunyuan3d-dit-v2-mini-fast',
    patterns: ['hunyuan3d-dit-v2-mini-fast/**'],
  },
  // Medium VRAM
  {
    id: 'hunyuan3d-paint-v2-0',
    repo: 'tencent/Hunyuan3D-2',
    subfolder: 'hunyuan3d-paint-v2-0',
    patterns: ['hunyuan3d-paint-v2-0/**'],
  },
  {
    id: 'hunyuan3d-paint-v2-0-turbo',
    repo: 'tencent/Hunyuan3D-2',
    subfolder: 'hunyuan3d-paint-v2-0-turbo',
    patterns: ['hunyuan3d-paint-v2-0-turbo/**'],
  },
  // High VRAM
  {
    id: 'hunyuan3d-dit-v2-0',
    repo: 'tencent/Hunyuan3D-2',
    subfolder: 'hunyuan3d-dit-v2-0',
    patterns: ['hunyuan3d-dit-v2-0/**'],
  },
  {
    id: 'hunyuan3d-dit-v2-0-turbo',
    repo: 'tencent/Hunyuan3D-2',
    subfolder: 'hunyuan3d-dit-v2-0-turbo',
    patterns: ['hunyuan3d-dit-v2-0-turbo/**'],
  },
  {
    id: 'hunyuan3d-dit-v2-0-fast',
    repo: 'tencent/Hunyuan3D-2',
    subfolder: 'hunyuan3d-dit-v2-0-fast',
    patterns: ['hunyuan3d-dit-v2-0-fast/**'],
  },
  {
    id: 'flux-schnell',
    repo: 'black-forest-labs/FLUX.1-schnell',
    subfolder: '',
    patterns: ['**/*'],
  },
  {
    id: 'sdxl',
    repo: 'stabilityai/stable-diffusion-xl-base-1.0',
    subfolder: '',
    patterns: ['**/*'],
  },
]

async function main() {
  console.log('[bundle-models] Pre-downloading Hunyuan3D model weights...')
  console.log('')
  console.log('  This will download ~2-12 GB per model variant (~36 GB total for all).')
  console.log('  Make sure you have sufficient disk space and a stable internet connection.')
  console.log('')

  for (const model of MODELS) {
    const destDir = join(modelsDir, model.id)
    mkdirSync(destDir, { recursive: true })

    if (existsSync(join(destDir, model.subfolder))) {
      console.log(`  [${model.id}] Already downloaded, skipping.`)
      continue
    }

    console.log(`  [${model.id}] Downloading from HuggingFace...`)

    try {
      // Try using the HuggingFace Hub CLI first
      const { execSync } = await import('child_process')
      execSync(
        `huggingface-cli download ${model.repo} --local-dir "${destDir}" ${model.patterns.map(p => `--include "${p}"`).join(' ')}`,
        { stdio: 'inherit', cwd: root }
      )
      console.log(`  [${model.id}] Done.`)
    } catch {
      console.log(`  [${model.id}] huggingface-cli not found. Install with: pip install huggingface_hub`)
      console.log(`  [${model.id}] Then run: huggingface-cli download ${model.repo} --local-dir "${destDir}"`)
      // Write a marker so the app knows where to look
      writeFileSync(
        join(destDir, '.download-info.json'),
        JSON.stringify({ repo: model.repo, subfolder: model.subfolder }, null, 2)
      )
    }
  }

  console.log('')
  console.log('[bundle-models] Done. Model weights are in resources/bundled-models/')
  console.log('[bundle-models] To include in the installer, update electron-builder config.')
}

main().catch(console.error)
