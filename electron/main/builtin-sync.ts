import { join } from 'path'
import { app } from 'electron'
import { cpSync, existsSync, mkdirSync, rmSync, readdirSync, statSync } from 'fs'
import { logger } from './logger'

export function getBuiltinExtensionsDir(): string {
  return join(app.getPath('userData'), 'builtin-extensions')
}

function getBuiltinResourcesDir(): string {
  if (app.isPackaged) {
    return join(process.resourcesPath, 'builtin-extensions')
  }
  // Dev: built-ins compiled to out/builtin-extensions by build-builtins.mjs
  return join(__dirname, '../../out/builtin-extensions')
}

/**
 * Copies built-in extensions from app resources to userData/builtin-extensions.
 * Always overwrites — ensures built-ins are always up to date with the app version.
 */
function getBundledExtensionsDir(): string {
  if (app.isPackaged) {
    return join(process.resourcesPath, 'bundled-extensions')
  }
  return join(__dirname, '../../resources/bundled-extensions')
}

export function syncBuiltinExtensions(): void {
  const resourcesDir = getBuiltinResourcesDir()
  const destDir = getBuiltinExtensionsDir()

  // Wipe dest first so removed extensions don't linger
  if (existsSync(destDir)) rmSync(destDir, { recursive: true, force: true })
  mkdirSync(destDir, { recursive: true })

  // Copy TypeScript-compiled builtins (processors)
  if (existsSync(resourcesDir)) {
    cpSync(resourcesDir, destDir, { recursive: true })
    logger.info(`[builtin-sync] Built-in extensions synced to ${destDir}`)
  }

  // Copy bundled model extensions (Hunyuan3D Mini variants)
  const bundledDir = getBundledExtensionsDir()
  if (existsSync(bundledDir)) {
    for (const ext of readdirSync(bundledDir)) {
      const extSrc = join(bundledDir, ext)
      if (!statSync(extSrc).isDirectory()) continue
      if (!existsSync(join(extSrc, 'manifest.json'))) continue
      cpSync(extSrc, join(destDir, ext), { recursive: true })
      logger.info(`[builtin-sync] Bundled extension "${ext}" synced`)
    }
  } else {
    logger.info('[builtin-sync] No bundled extensions found, skipping.')
  }
}
