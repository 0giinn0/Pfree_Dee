export interface ModelEntry {
  id: string
  name: string
  description: string
  vramGb: number
  sizeGb: number
  category: 'low' | 'medium' | 'high'
  hfRepo: string
  hfSubfolder: string
  extensionId: string
  defaultSelected: boolean
}

export const MODEL_CATALOG: ModelEntry[] = [
  {
    id: 'lcm-sd-txt2img',
    name: 'Text to Image (SD 1.5 + LCM)',
    description: 'Fast text-to-image generation. Dual-mode: LCM (2-4 steps) or quality SD (20-50 steps). Fits 4 GB VRAM.',
    vramGb: 4, sizeGb: 2.0, category: 'low',
    hfRepo: 'runwayml/stable-diffusion-v1-5', hfSubfolder: '',
    extensionId: 'lcm-sd-txt2img', defaultSelected: true,
  },
  {
    id: 'hunyuan3d-mini',
    name: 'Hunyuan3D 2 Mini',
    description: 'Lightweight 0.6B image-to-3D model. Good quality for low VRAM.',
    vramGb: 6, sizeGb: 2.0, category: 'low',
    hfRepo: 'tencent/Hunyuan3D-2mini', hfSubfolder: 'hunyuan3d-dit-v2-mini',
    extensionId: 'hunyuan3d-mini', defaultSelected: true,
  },
  {
    id: 'hunyuan3d-mini-turbo',
    name: 'Hunyuan3D 2 Mini Turbo',
    description: 'Step-distilled variant of Hunyuan3D Mini. Faster generation with slightly lower quality.',
    vramGb: 6, sizeGb: 2.0, category: 'low',
    hfRepo: 'tencent/Hunyuan3D-2mini', hfSubfolder: 'hunyuan3d-dit-v2-mini-turbo',
    extensionId: 'hunyuan3d-mini-turbo', defaultSelected: false,
  },
  {
    id: 'hunyuan3d-mini-fast',
    name: 'Hunyuan3D 2 Mini Fast',
    description: 'Guidance-distilled variant. Fastest generation, lowest quality.',
    vramGb: 6, sizeGb: 2.0, category: 'low',
    hfRepo: 'tencent/Hunyuan3D-2mini', hfSubfolder: 'hunyuan3d-dit-v2-mini-fast',
    extensionId: 'hunyuan3d-mini-fast', defaultSelected: false,
  },
  {
    id: 'hunyuan-texture-paint',
    name: 'Hunyuan Texture Paint',
    description: 'Photorealistic PBR textures for any mesh. Multi-view diffusion. 512-1024px textures.',
    vramGb: 8, sizeGb: 2.6, category: 'medium',
    hfRepo: 'tencent/Hunyuan3D-2', hfSubfolder: 'hunyuan3d-paint-v2-0',
    extensionId: 'hunyuan-texture-paint', defaultSelected: false,
  },
  {
    id: 'hunyuan-texture-paint-turbo',
    name: 'Hunyuan Texture Paint Turbo',
    description: 'Faster texture generation with fewer steps. Good quality, lower VRAM.',
    vramGb: 6, sizeGb: 2.6, category: 'medium',
    hfRepo: 'tencent/Hunyuan3D-2', hfSubfolder: 'hunyuan3d-paint-v2-0-turbo',
    extensionId: 'hunyuan-texture-paint', defaultSelected: true,
  },
  {
    id: 'hunyuan3d-dit-v2-0',
    name: 'Hunyuan3D 2.0 (Full)',
    description: 'Full 1.1B Hunyuan3D shape model. Higher quality geometry than Mini variants.',
    vramGb: 10, sizeGb: 2.0, category: 'high',
    hfRepo: 'tencent/Hunyuan3D-2', hfSubfolder: 'hunyuan3d-dit-v2-0',
    extensionId: 'hunyuan3d-dit-v2-0', defaultSelected: false,
  },
  {
    id: 'hunyuan3d-dit-v2-0-turbo',
    name: 'Hunyuan3D 2.0 Turbo',
    description: 'Step-distilled full Hunyuan3D. Faster, slightly lower quality.',
    vramGb: 10, sizeGb: 2.0, category: 'high',
    hfRepo: 'tencent/Hunyuan3D-2', hfSubfolder: 'hunyuan3d-dit-v2-0-turbo',
    extensionId: 'hunyuan3d-dit-v2-0-turbo', defaultSelected: false,
  },
  {
    id: 'hunyuan3d-dit-v2-0-fast',
    name: 'Hunyuan3D 2.0 Fast',
    description: 'Guidance-distilled full Hunyuan3D. Fastest full-quality model.',
    vramGb: 10, sizeGb: 2.0, category: 'high',
    hfRepo: 'tencent/Hunyuan3D-2', hfSubfolder: 'hunyuan3d-dit-v2-0-fast',
    extensionId: 'hunyuan3d-dit-v2-0-fast', defaultSelected: false,
  },
  {
    id: 'flux-schnell',
    name: 'FLUX.1-schnell',
    description: 'Best-quality open text-to-image model. Apache 2.0. 8-12 GB VRAM.',
    vramGb: 12, sizeGb: 12.0, category: 'high',
    hfRepo: 'black-forest-labs/FLUX.1-schnell', hfSubfolder: '',
    extensionId: 'flux-schnell', defaultSelected: false,
  },
  {
    id: 'sdxl',
    name: 'Stable Diffusion XL',
    description: 'High-quality text-to-image. 1024x1024 native. 8 GB VRAM.',
    vramGb: 8, sizeGb: 7.0, category: 'high',
    hfRepo: 'stabilityai/stable-diffusion-xl-base-1.0', hfSubfolder: '',
    extensionId: 'sdxl-txt2img', defaultSelected: false,
  },
]
