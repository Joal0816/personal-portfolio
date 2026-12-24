'use client'

import { useEffect, useRef, useState } from 'react'
import { Cpu } from 'lucide-react'
import type * as Three from 'three'

type ThreeNS = typeof import('three')
type Reg = <T extends { dispose: () => void }>(item: T) => T

export type BenchBoardId = 'stm32f103' | 'stm32f407' | 'esp32' | 'arduinoUno' | 'raspberryPi'

interface Materials {
  boardSide: Three.MeshStandardMaterial
  bottom: Three.MeshStandardMaterial
  gold: Three.MeshStandardMaterial
  silver: Three.MeshStandardMaterial
  metalDark: Three.MeshStandardMaterial
  dark: Three.MeshStandardMaterial
  black: Three.MeshStandardMaterial
  chip: Three.MeshStandardMaterial
  white: Three.MeshStandardMaterial
  cream: Three.MeshStandardMaterial
  green: Three.MeshStandardMaterial
  ledRed: Three.MeshStandardMaterial
  ledGreen: Three.MeshStandardMaterial
  ledBlue: Three.MeshStandardMaterial
  ledAmber: Three.MeshStandardMaterial
  ledOff: Three.MeshStandardMaterial
}

interface HeaderOptions {
  cx: number
  cz: number
  count: number
  along: 'x' | 'z'
  rows?: 1 | 2
  pitch?: number
  pinH?: number
  baseH?: number
  baseMat?: Three.Material
  pinMat?: Three.Material
}

interface QfpOptions {
  x: number
  z: number
  size: number
  pins: number
  label?: string
  h?: number
  mat?: Three.Material
}

interface DipOptions {
  x: number
  z: number
  length: number
  width: number
  pins: number
  label?: string
}

interface LabelOptions {
  background?: string
  color?: string
  size?: number
}

interface Kit {
  slab(
    parent: Three.Object3D,
    w: number,
    h: number,
    d: number,
    mat: Three.Material,
    x: number,
    y: number,
    z: number,
  ): Three.Mesh
  block(
    parent: Three.Object3D,
    w: number,
    h: number,
    d: number,
    mat: Three.Material,
    x: number,
    z: number,
    base?: number,
  ): Three.Mesh
  cyl(
    parent: Three.Object3D,
    rTop: number,
    rBot: number,
    h: number,
    mat: Three.Material,
    x: number,
    z: number,
    base?: number,
    seg?: number,
  ): Three.Mesh
  cylX(parent: Three.Object3D, r: number, len: number, mat: Three.Material, x: number, y: number, z: number): Three.Mesh
  header(parent: Three.Object3D, opts: HeaderOptions): void
  label(
    parent: Three.Object3D,
    text: string,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    options?: LabelOptions,
  ): void
  qfp(parent: Three.Object3D, opts: QfpOptions): void
  dip(parent: Three.Object3D, opts: DipOptions): void
  led(parent: Three.Object3D, x: number, z: number, mat: Three.Material, size?: number): void
  button(parent: Three.Object3D, x: number, z: number, size?: number, capMat?: Three.Material): void
  hole(parent: Three.Object3D, x: number, z: number, r?: number): void
  terminal(parent: Three.Object3D, x: number, z: number): void
  ring(
    parent: Three.Object3D,
    cx: number,
    cz: number,
    radius: number,
    count: number,
    mat: Three.Material,
    size?: number,
  ): void
}

const U = 0.04 // scene units per millimetre

type BoardDef = {
  board: number
  w: number
  d: number
  silk: string
}

const BOARDS: Record<BenchBoardId, BoardDef> = {
  stm32f103: { board: 0x1f63c4, w: 53, d: 23, silk: '#f4f1e8' },
  stm32f407: { board: 0x1b6fd6, w: 100, d: 66, silk: '#f4f1e8' },
  esp32: { board: 0x1b1b1e, w: 54.4, d: 27.9, silk: '#f4f1e8' },
  arduinoUno: { board: 0x00979d, w: 68.6, d: 53.4, silk: '#f4f1e8' },
  raspberryPi: { board: 0x2f7d4f, w: 85.6, d: 56.5, silk: '#f4f1e8' },
}

function createMaterials(THREE: ThreeNS, reg: Reg, boardColor: number): Materials {
  const mat = (options: Three.MeshStandardMaterialParameters) => reg(new THREE.MeshStandardMaterial(options))
  return {
    boardSide: mat({ color: new THREE.Color(boardColor).multiplyScalar(0.72), roughness: 0.78, metalness: 0.05 }),
    bottom: mat({ color: 0x0c0b0a, roughness: 0.9 }),
    gold: mat({ color: 0xe9b64b, roughness: 0.3, metalness: 0.75 }),
    silver: mat({ color: 0xd9dde2, roughness: 0.28, metalness: 0.85 }),
    metalDark: mat({ color: 0x8f9499, roughness: 0.35, metalness: 0.8 }),
    dark: mat({ color: 0x161513, roughness: 0.55, metalness: 0.25 }),
    black: mat({ color: 0x0c0c0b, roughness: 0.86 }),
    chip: mat({ color: 0x1c1b19, roughness: 0.4, metalness: 0.22 }),
    white: mat({ color: 0xf2eee2, roughness: 0.6 }),
    cream: mat({ color: 0xe7ddc2, roughness: 0.7 }),
    green: mat({ color: 0x2f9b5f, roughness: 0.6 }),
    ledRed: mat({ color: 0xff5a45, emissive: 0xff2d1f, emissiveIntensity: 1.2 }),
    ledGreen: mat({ color: 0x8ad86f, emissive: 0x46e06e, emissiveIntensity: 0.9 }),
    ledBlue: mat({ color: 0x6fb2ff, emissive: 0x2d7dff, emissiveIntensity: 1.1 }),
    ledAmber: mat({ color: 0xffc04d, emissive: 0xff9d1a, emissiveIntensity: 1 }),
    ledOff: mat({ color: 0x4a4842, roughness: 0.5 }),
  }
}

function createKit(THREE: ThreeNS, reg: Reg, mats: Materials): Kit {
  const slab = (
    parent: Three.Object3D,
    w: number,
    h: number,
    d: number,
    mat: Three.Material,
    x: number,
    y: number,
    z: number,
  ) => {
    const mesh = new THREE.Mesh(reg(new THREE.BoxGeometry(w, h, d)), mat)
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }

  const block = (
    parent: Three.Object3D,
    w: number,
    h: number,
    d: number,
    mat: Three.Material,
    x: number,
    z: number,
    base = 0,
  ) => slab(parent, w, h, d, mat, x, base + h / 2, z)

  const cyl = (
    parent: Three.Object3D,
    rTop: number,
    rBot: number,
    h: number,
    mat: Three.Material,
    x: number,
    z: number,
    base = 0,
    seg = 20,
  ) => {
    const mesh = new THREE.Mesh(reg(new THREE.CylinderGeometry(rTop, rBot, h, seg)), mat)
    mesh.position.set(x, base + h / 2, z)
    parent.add(mesh)
    return mesh
  }

  const cylX = (
    parent: Three.Object3D,
    r: number,
    len: number,
    mat: Three.Material,
    x: number,
    y: number,
    z: number,
  ) => {
    const mesh = new THREE.Mesh(reg(new THREE.CylinderGeometry(r, r, len, 20)), mat)
    mesh.rotation.z = Math.PI / 2
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }

  const header = (parent: Three.Object3D, opts: HeaderOptions) => {
    const rows = opts.rows ?? 1
    const pitch = opts.pitch ?? 2.54 * U
    const pinH = opts.pinH ?? 0.2
    const baseH = opts.baseH ?? 0.085
    const len = opts.count * pitch
    const width = rows === 2 ? pitch + 0.08 : 0.12
    block(
      parent,
      opts.along === 'x' ? len : width,
      baseH,
      opts.along === 'x' ? width : len,
      opts.baseMat ?? mats.black,
      opts.cx,
      opts.cz,
    )
    const pinGeo = reg(new THREE.BoxGeometry(0.034, pinH, 0.034))
    const pins = new THREE.InstancedMesh(pinGeo, opts.pinMat ?? mats.gold, rows * opts.count)
    const dummy = new THREE.Object3D()
    let index = 0
    for (let row = 0; row < rows; row += 1) {
      const side = rows === 2 ? (row === 0 ? -pitch / 2 : pitch / 2) : 0
      for (let i = 0; i < opts.count; i += 1) {
        const along = (i - (opts.count - 1) / 2) * pitch
        dummy.position.set(
          opts.cx + (opts.along === 'x' ? along : side),
          baseH + pinH / 2,
          opts.cz + (opts.along === 'x' ? side : along),
        )
        dummy.updateMatrix()
        pins.setMatrixAt(index, dummy.matrix)
        index += 1
      }
    }
    pins.instanceMatrix.needsUpdate = true
    pins.computeBoundingBox()
    pins.computeBoundingSphere()
    parent.add(pins)
  }

  const label = (
    parent: Three.Object3D,
    text: string,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    options: LabelOptions = {},
  ) => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = Math.max(64, Math.round(512 * (h / w)))
    const ctx = canvas.getContext('2d')
    if (ctx) {
      if (options.background) {
        ctx.fillStyle = options.background
        ctx.beginPath()
        ctx.roundRect(0, 0, canvas.width, canvas.height, 22)
        ctx.fill()
      }
      let size = options.size ?? Math.round(canvas.height * 0.58)
      ctx.font = `800 ${size}px ui-monospace, Menlo, Consolas, monospace`
      while (ctx.measureText(text).width > canvas.width - 24 && size > 10) {
        size -= 2
        ctx.font = `800 ${size}px ui-monospace, Menlo, Consolas, monospace`
      }
      ctx.fillStyle = options.color ?? '#f2eee2'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2)
    }
    const texture = reg(new THREE.CanvasTexture(canvas))
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 4
    const material = reg(
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
    )
    const plane = new THREE.Mesh(reg(new THREE.PlaneGeometry(w, h)), material)
    plane.rotation.x = -Math.PI / 2
    plane.position.set(x, y, z)
    parent.add(plane)
  }

  const qfp = (parent: Three.Object3D, opts: QfpOptions) => {
    const h = opts.h ?? 0.085
    block(parent, opts.size, h, opts.size, opts.mat ?? mats.chip, opts.x, opts.z, 0)
    const leadGeo = reg(new THREE.BoxGeometry(1, 1, 1))
    const leads = new THREE.InstancedMesh(leadGeo, mats.silver, opts.pins * 4)
    const dummy = new THREE.Object3D()
    let index = 0
    const sideSpread = opts.size * 0.78
    for (let i = 0; i < opts.pins; i += 1) {
      const t = opts.pins === 1 ? 0 : (i / (opts.pins - 1) - 0.5) * sideSpread
      for (const dir of [-1, 1]) {
        const lx = opts.x + dir * (opts.size / 2 + 0.028)
        dummy.position.set(lx, 0.018, opts.z + t)
        dummy.scale.set(0.062, 0.03, 0.026)
        dummy.updateMatrix()
        leads.setMatrixAt(index, dummy.matrix)
        index += 1
        dummy.position.set(opts.x + t, 0.018, opts.z + dir * (opts.size / 2 + 0.028))
        dummy.scale.set(0.026, 0.03, 0.062)
        dummy.updateMatrix()
        leads.setMatrixAt(index, dummy.matrix)
        index += 1
      }
    }
    leads.instanceMatrix.needsUpdate = true
    leads.computeBoundingBox()
    leads.computeBoundingSphere()
    parent.add(leads)
    if (opts.label) {
      label(parent, opts.label, opts.size * 0.94, opts.size * 0.36, opts.x, h + 0.004, opts.z, {
        size: 88,
      })
    }
  }

  const dip = (parent: Three.Object3D, opts: DipOptions) => {
    block(parent, opts.length, 0.11, opts.width, mats.chip, opts.x, opts.z, 0)
    const legGeo = reg(new THREE.BoxGeometry(1, 1, 1))
    const legs = new THREE.InstancedMesh(legGeo, mats.silver, opts.pins * 2)
    const dummy = new THREE.Object3D()
    let index = 0
    for (let i = 0; i < opts.pins; i += 1) {
      const t = (i / (opts.pins - 1) - 0.5) * opts.length * 0.84
      for (const dir of [-1, 1]) {
        dummy.position.set(opts.x + t, 0.025, opts.z + dir * (opts.width / 2 + 0.045))
        dummy.scale.set(0.03, 0.028, 0.095)
        dummy.updateMatrix()
        legs.setMatrixAt(index, dummy.matrix)
        index += 1
      }
    }
    legs.instanceMatrix.needsUpdate = true
    legs.computeBoundingBox()
    legs.computeBoundingSphere()
    parent.add(legs)
    if (opts.label) {
      label(parent, opts.label, opts.length * 0.82, 0.2, opts.x, 0.115, opts.z, { size: 78 })
    }
  }

  const led = (parent: Three.Object3D, x: number, z: number, mat: Three.Material, size = 0.072) => {
    block(parent, size * 1.35, 0.025, size * 1.35, mats.white, x, z, 0)
    block(parent, size, 0.045, size, mat, x, z, 0.025)
  }

  const button = (
    parent: Three.Object3D,
    x: number,
    z: number,
    size = 0.16,
    capMat: Three.Material = mats.metalDark,
  ) => {
    block(parent, size, 0.05, size, mats.black, x, z, 0)
    cyl(parent, size * 0.32, size * 0.32, 0.035, capMat, x, z, 0.05, 16)
  }

  const hole = (parent: Three.Object3D, x: number, z: number, r = 0.075) => {
    cyl(parent, r, r, 0.012, mats.dark, x, z, 0.002, 16)
  }

  const terminal = (parent: Three.Object3D, x: number, z: number) => {
    block(parent, 0.27, 0.24, 0.28, mats.green, x, z, 0)
    cyl(parent, 0.07, 0.07, 0.045, mats.silver, x, z, 0.24, 12)
    slab(parent, 0.1, 0.02, 0.025, mats.dark, x, 0.275, z)
  }

  const ring = (
    parent: Three.Object3D,
    cx: number,
    cz: number,
    radius: number,
    count: number,
    mat: Three.Material,
    size = 0.035,
  ) => {
    const geo = reg(new THREE.CylinderGeometry(size, size, 0.035, 10))
    const dots = new THREE.InstancedMesh(geo, mat, count)
    const dummy = new THREE.Object3D()
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2
      dummy.position.set(cx + Math.cos(a) * radius, 0.03, cz + Math.sin(a) * radius)
      dummy.updateMatrix()
      dots.setMatrixAt(i, dummy.matrix)
    }
    dots.instanceMatrix.needsUpdate = true
    dots.computeBoundingBox()
    dots.computeBoundingSphere()
    parent.add(dots)
  }

  return { slab, block, cyl, cylX, header, label, qfp, dip, led, button, hole, terminal, ring }
}

type TextureTools = {
  px: (x: number) => number
  py: (z: number) => number
  s: number
}

function createBoardFace(
  THREE: ThreeNS,
  reg: Reg,
  w: number,
  d: number,
  color: number,
  draw: (ctx: CanvasRenderingContext2D, tools: TextureTools) => void,
) {
  const cw = 1024
  const ch = Math.max(160, Math.round((cw * d) / w))
  const canvas = document.createElement('canvas')
  canvas.width = cw
  canvas.height = ch
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = `#${color.toString(16).padStart(6, '0')}`
    ctx.fillRect(0, 0, cw, ch)
    const s = cw / w
    draw(ctx, {
      px: (x) => (x + w / 2) * s,
      py: (z) => (z + d / 2) * (ch / d),
      s,
    })
  }
  const texture = reg(new THREE.CanvasTexture(canvas))
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function trace(
  ctx: CanvasRenderingContext2D,
  tools: TextureTools,
  points: Array<[number, number]>,
  color = 'rgba(255,255,255,0.16)',
  width = 0.014,
) {
  ctx.strokeStyle = color
  ctx.lineWidth = Math.max(1, width * tools.s)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.beginPath()
  points.forEach(([x, z], index) => {
    if (index === 0) ctx.moveTo(tools.px(x), tools.py(z))
    else ctx.lineTo(tools.px(x), tools.py(z))
  })
  ctx.stroke()
}

function silk(
  ctx: CanvasRenderingContext2D,
  tools: TextureTools,
  text: string,
  x: number,
  z: number,
  size: number,
  options: { align?: CanvasTextAlign; color?: string; rotate?: number } = {},
) {
  ctx.save()
  ctx.translate(tools.px(x), tools.py(z))
  if (options.rotate) ctx.rotate(options.rotate)
  ctx.fillStyle = options.color ?? '#f4f1e8'
  ctx.font = `700 ${Math.max(8, size * tools.s)}px 'Segoe UI', Arial, sans-serif`
  ctx.textAlign = options.align ?? 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, 0, 0)
  ctx.restore()
}

function silkRing(ctx: CanvasRenderingContext2D, tools: TextureTools, x: number, z: number, r: number) {
  ctx.strokeStyle = '#f4f1e8'
  ctx.lineWidth = Math.max(1, 0.018 * tools.s)
  ctx.beginPath()
  ctx.arc(tools.px(x), tools.py(z), r * tools.s, 0, Math.PI * 2)
  ctx.stroke()
}

type Ctx = {
  T: ThreeNS
  reg: Reg
  kit: Kit
  mats: Materials
  def: BoardDef
}

function makeBase(ctx: Ctx, texture: Three.Texture) {
  const { T, reg, mats, def } = ctx
  const w = def.w * U
  const d = def.d * U
  const t = 0.075
  const group = new T.Group()
  const top = reg(new T.MeshStandardMaterial({ map: texture, roughness: 0.72, metalness: 0.06 }))
  const board = new T.Mesh(reg(new T.BoxGeometry(w, t, d)), [
    mats.boardSide,
    mats.boardSide,
    top,
    mats.bottom,
    mats.boardSide,
    mats.boardSide,
  ])
  board.position.y = -t / 2
  group.add(board)
  const edges = new T.LineSegments(
    reg(new T.EdgesGeometry(new T.BoxGeometry(w, t, d))),
    reg(new T.LineBasicMaterial({ color: 0x120f0c })),
  )
  edges.position.y = -t / 2
  group.add(edges)
  return { group, w, d }
}

/* ------------------------------------------------------------------ */
/* STM32F103C8T6 — "Blue Pill"                                         */
/* ------------------------------------------------------------------ */
function buildBluePill(ctx: Ctx) {
  const { T, reg, kit, mats, def } = ctx
  const w = def.w * U
  const d = def.d * U
  const texture = createBoardFace(T, reg, w, d, def.board, (c, p) => {
    trace(c, p, [[-0.15, -0.15], [-0.15, -0.26], [-0.5, -0.28], [-0.5, -0.36]])
    trace(c, p, [[-0.15, 0.15], [-0.15, 0.26], [-0.45, 0.28], [-0.45, 0.36]])
    trace(c, p, [[0.02, -0.1], [0.3, -0.1], [0.3, -0.36]])
    trace(c, p, [[0.02, 0.08], [0.52, 0.08], [0.52, -0.36]])
    trace(c, p, [[-0.3, 0.0], [-0.72, 0.0], [-0.72, 0.36]])
    trace(c, p, [[0.35, 0.05], [0.72, 0.05], [0.72, 0.36]])
    trace(c, p, [[0.6, 0.22], [0.82, 0.22], [0.82, 0.36]])
    silk(c, p, 'BLUE PILL', -0.88, -0.235, 0.105, { align: 'left' })
    silk(c, p, 'STM32F103C8T6', 0.1, 0.235, 0.095)
    silk(c, p, 'USB', -0.9, 0.235, 0.08)
    silk(c, p, 'SWD', 0.92, 0.23, 0.07)
    silk(c, p, 'PWR', 0.55, -0.27, 0.05)
    silk(c, p, 'PC13', 0.76, -0.27, 0.05)
    silk(c, p, 'BOOT', 0.62, 0.31, 0.05)
  })
  const { group } = makeBase(ctx, texture)
  const hz = d / 2 - 0.1
  kit.header(group, { cx: 0, cz: -hz, count: 20, along: 'x' })
  kit.header(group, { cx: 0, cz: hz, count: 20, along: 'x' })

  kit.qfp(group, { x: -0.15, z: 0, size: 0.29, pins: 10, label: 'STM32', h: 0.08 })
  kit.block(group, 0.18, 0.05, 0.085, mats.silver, 0.3, -0.12)
  kit.cyl(group, 0.038, 0.038, 0.05, mats.silver, 0.3, 0.12, 0.005, 12)
  kit.cyl(group, 0.032, 0.032, 0.04, mats.silver, 0.52, 0.02, 0.005, 12)
  // micro-USB overhang
  kit.slab(group, 0.24, 0.105, 0.19, mats.silver, -w / 2 - 0.035, 0.055, 0)
  kit.slab(group, 0.03, 0.06, 0.13, mats.dark, -w / 2 - 0.14, 0.058, 0)
  // reset button
  kit.button(group, -w / 2 + 0.34, -0.21, 0.13, mats.silver)
  // BOOT0/BOOT1 jumpers
  kit.header(group, { cx: 0.62, cz: 0.18, count: 3, along: 'x', rows: 2, pinH: 0.13, baseH: 0.07 })
  kit.block(group, 0.07, 0.075, 0.13, mats.dark, 0.55, 0.18, 0.1)
  kit.block(group, 0.07, 0.075, 0.13, mats.gold, 0.68, 0.18, 0.1)
  // SWD 4-pin
  kit.header(group, { cx: 0.9, cz: 0, count: 4, along: 'z', pinH: 0.16, baseH: 0.07 })
  kit.led(group, 0.56, -0.22, mats.ledRed, 0.06)
  kit.led(group, 0.72, -0.22, mats.ledGreen, 0.06)
  kit.block(group, 0.11, 0.04, 0.13, mats.dark, -0.62, 0.25)
  kit.block(group, 0.075, 0.03, 0.06, mats.cream, 0.1, 0.25)
  kit.block(group, 0.075, 0.03, 0.06, mats.cream, 0.24, 0.25)
  return group
}

/* ------------------------------------------------------------------ */
/* RT-Spark "Spark-1" — STM32F407ZGT6 blue board with LCD, 40-pin,     */
/* coin cell, LED ring, PMODs, terminals, touch keys, SD and USB.     */
/* ------------------------------------------------------------------ */
function buildSpark(ctx: Ctx) {
  const { T, reg, kit, mats, def } = ctx
  const w = def.w * U
  const d = def.d * U
  const hw = w / 2
  const hd = d / 2
  const texture = createBoardFace(T, reg, w, d, def.board, (c, p) => {
    trace(c, p, [[-0.2, 0.3], [-0.2, 0.9], [-0.55, 0.9]])
    trace(c, p, [[0.2, 0.45], [0.55, 0.45], [0.55, 0.85]])
    trace(c, p, [[0.1, 0.1], [0.45, 0.1], [0.45, -0.12]])
    trace(c, p, [[-0.15, -0.05], [-0.15, -0.45], [-0.35, -0.45]])
    trace(c, p, [[0.45, 0.2], [1.35, 0.2], [1.35, -0.15]])
    trace(c, p, [[-1.5, 0.0], [-1.25, 0.0], [-1.25, 0.35]])
    trace(c, p, [[-0.4, 1.05], [-0.1, 1.05], [-0.1, 0.75]])
    silk(c, p, 'RT-Spark', 0.55, -0.78, 0.2)
    silk(c, p, 'SPARK-1 · RT-Thread', 0.55, -0.95, 0.095)
    silk(c, p, 'SPARK-1', -0.85, 1.12, 0.08)
    silk(c, p, 'PMOD1', -1.78, 0.32, 0.06, { rotate: -Math.PI / 2 })
    silk(c, p, 'PMOD2', -1.78, 0.9, 0.06, { rotate: -Math.PI / 2 })
    silk(c, p, 'SD CARD', -0.62, 0.95, 0.06)
    silk(c, p, 'USB-FS', 0.82, 1.1, 0.055)
    silk(c, p, 'ST-Link', 1.24, 1.1, 0.055)
    silk(c, p, 'RESET', 0.22, 1.13, 0.055)
    silk(c, p, 'RS485', 1.8, -0.86, 0.05)
    silk(c, p, 'CAN', 1.8, -0.52, 0.05)
    silkRing(c, p, -hw + 0.12, -hd + 0.12, 0.06)
    silkRing(c, p, hw - 0.12, -hd + 0.12, 0.06)
    silkRing(c, p, -hw + 0.12, hd - 0.12, 0.06)
    silkRing(c, p, hw - 0.12, hd - 0.12, 0.06)
  })
  const { group } = makeBase(ctx, texture)

  // 240x240 LCD module, top-left
  kit.block(group, 1.46, 0.065, 1.26, mats.black, -1.07, -0.56, 0)
  kit.block(group, 1.32, 0.045, 1.12, mats.dark, -1.07, -0.56, 0.065)
  const screenTexture = reg(new T.CanvasTexture(drawScreen()))
  screenTexture.colorSpace = T.SRGBColorSpace
  const screenMat = reg(new T.MeshBasicMaterial({ map: screenTexture }))
  const screen = new T.Mesh(reg(new T.PlaneGeometry(1.06, 1.06)), screenMat)
  screen.rotation.x = -Math.PI / 2
  screen.position.set(-1.07, 0.114, -0.56)
  group.add(screen)

  // 40-pin header, top-right
  kit.header(group, { cx: 0.95, cz: -1.12, count: 20, along: 'x', rows: 2, pinH: 0.11, baseH: 0.11 })

  // CR1220 coin cell holder
  kit.cyl(group, 0.34, 0.34, 0.075, mats.silver, 0.86, -0.36, 0, 28)
  kit.cyl(group, 0.25, 0.25, 0.02, mats.gold, 0.86, -0.36, 0.075, 24)
  kit.slab(group, 0.3, 0.012, 0.06, mats.silver, 0.86, 0.1, -0.36)

  // LQFP144 MCU and 16 MB flash
  kit.qfp(group, { x: 0.03, z: 0.2, size: 0.6, pins: 18, label: 'STM32F407ZGT6', h: 0.095 })
  kit.qfp(group, { x: -0.42, z: -0.08, size: 0.28, pins: 8, label: 'W25Q128', h: 0.07 })
  kit.qfp(group, { x: -1.62, z: -0.1, size: 0.2, pins: 6, label: '', h: 0.07 })
  kit.qfp(group, { x: -1.34, z: -0.16, size: 0.16, pins: 6, label: '', h: 0.06 })
  kit.block(group, 0.17, 0.055, 0.17, mats.white, -1.56, 0.92)
  kit.block(group, 0.16, 0.05, 0.1, mats.cream, -0.05, 0.55)
  kit.slab(group, 0.08, 0.07, 0.08, mats.dark, -0.45, 0.34, -0.55)

  // 19-LED ring with the Spark-10Pin header in the middle
  kit.ring(group, -0.84, 0.4, 0.45, 19, mats.ledAmber, 0.035)
  kit.cyl(group, 0.36, 0.36, 0.012, mats.silver, -0.84, 0.4, 0, 32)
  kit.header(group, { cx: -0.84, cz: 0.4, count: 5, along: 'x', rows: 2, pinH: 0.2, baseH: 0.085 })
  kit.cyl(group, 0.05, 0.05, 0.05, mats.dark, -0.84, 0.4, 0.085, 12)
  kit.cyl(group, 0.14, 0.14, 0.17, mats.black, 0.93, 0.52, 0, 20) // buzzer
  kit.cyl(group, 0.05, 0.05, 0.02, mats.dark, 0.93, 0.52, 0.17, 12)

  // PMOD connectors on the left edge
  kit.header(group, { cx: -1.88, cz: 0.32, count: 6, along: 'z', rows: 2, pinH: 0.14, baseH: 0.085 })
  kit.header(group, { cx: -1.88, cz: 0.9, count: 6, along: 'z', rows: 2, pinH: 0.14, baseH: 0.085 })

  // SD card slot, bottom edge
  kit.block(group, 0.56, 0.055, 0.25, mats.silver, -0.6, 1.16, 0)
  kit.slab(group, 0.42, 0.028, 0.04, mats.dark, -0.6, 0.045, 1.28)

  // USB-FS and ST-Link ports
  kit.slab(group, 0.24, 0.1, 0.22, mats.silver, 0.82, 0.05, 1.22)
  kit.slab(group, 0.22, 0.1, 0.2, mats.silver, 1.22, 0.05, 1.22)
  kit.slab(group, 0.08, 0.03, 0.12, mats.dark, 0.9, 0.105, 1.22)

  // Reset and four round touch keys
  kit.button(group, 0.2, 1.1, 0.15, mats.silver)
  for (const [x, z] of [
    [0.95, 0.95],
    [1.25, 0.95],
    [0.95, 0.72],
    [1.25, 0.72],
  ] as const) {
    kit.cyl(group, 0.075, 0.075, 0.045, mats.black, x, z, 0, 18)
    kit.cyl(group, 0.05, 0.05, 0.015, mats.metalDark, x, z, 0.045, 16)
  }

  // Right edge: green screw terminals, audio jack, power switch
  kit.terminal(group, 1.92, -0.68)
  kit.terminal(group, 1.92, -0.34)
  kit.cylX(group, 0.105, 0.2, mats.black, 1.98, 0.1, 0.18)
  kit.block(group, 0.24, 0.09, 0.2, mats.black, 1.9, 0.62, 0)
  kit.block(group, 0.15, 0.07, 0.15, mats.cream, 1.88, 0.88, 0)

  // IR pair + RGB LED + holes
  kit.led(group, -0.92, 1.14, mats.ledOff, 0.06)
  kit.led(group, -0.74, 1.14, mats.ledBlue, 0.06)
  kit.led(group, -1.44, 0.42, mats.ledGreen, 0.055)
  for (const [x, z] of [
    [-hw + 0.12, -hd + 0.12],
    [hw - 0.12, -hd + 0.12],
    [-hw + 0.12, hd - 0.12],
    [hw - 0.12, hd - 0.12],
  ] as const) {
    kit.hole(group, x, z, 0.06)
  }
  return group
}

function drawScreen() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#05070a'
    ctx.fillRect(0, 0, 512, 512)
    ctx.strokeStyle = 'rgba(233,182,75,0.55)'
    ctx.lineWidth = 4
    ctx.strokeRect(18, 18, 476, 476)
    ctx.fillStyle = '#e9b64b'
    ctx.textAlign = 'center'
    ctx.font = '800 64px ui-monospace, Menlo, Consolas, monospace'
    ctx.fillText('RT-Thread', 256, 220)
    ctx.font = '600 34px ui-monospace, Menlo, Consolas, monospace'
    ctx.fillStyle = '#f4efe2'
    ctx.fillText('Spark-1', 256, 278)
    ctx.fillStyle = '#7ab864'
    ctx.font = '600 26px ui-monospace, Menlo, Consolas, monospace'
    ctx.fillText('msh >', 256, 350)
  }
  return canvas
}

/* ------------------------------------------------------------------ */
/* ESP32 DevKitC — WROOM-32 module with shield and PCB antenna        */
/* ------------------------------------------------------------------ */
function buildEsp32(ctx: Ctx) {
  const { T, reg, kit, mats, def } = ctx
  const w = def.w * U
  const d = def.d * U
  const texture = createBoardFace(T, reg, w, d, def.board, (c, p) => {
    trace(c, p, [[-0.55, 0.1], [-0.32, 0.1], [-0.32, 0.3], [-0.3, 0.44]])
    trace(c, p, [[-0.55, -0.08], [-0.2, -0.08], [-0.2, -0.44]])
    trace(c, p, [[-0.85, 0.2], [-0.62, 0.2]])
    trace(c, p, [[-0.85, -0.2], [-0.62, -0.2]])
    for (let i = 0; i < 7; i += 1) {
      const x = 0.74 + i * 0.045
      trace(c, p, [[x, -0.28], [x, 0.28]], 'rgba(233,182,75,0.75)', 0.02)
    }
    trace(c, p, [[0.74, 0.28], [1.03, 0.28]], 'rgba(233,182,75,0.75)', 0.02)
    trace(c, p, [[0.74, -0.28], [1.03, -0.28]], 'rgba(233,182,75,0.75)', 0.02)
    silk(c, p, 'ESP32 DEVKIT V1', -0.72, 0.32, 0.075)
    silk(c, p, 'EN', -0.55, -0.3, 0.055)
    silk(c, p, 'BOOT', -0.08, -0.3, 0.055)
    silk(c, p, 'USB', -0.98, 0.3, 0.05)
    silk(c, p, '3V3', 0.0, 0.31, 0.05)
    silk(c, p, 'GND', 0.14, 0.31, 0.05)
  })
  const { group } = makeBase(ctx, texture)
  const hz = d / 2 - 0.085
  kit.header(group, { cx: -0.23, cz: -hz, count: 15, along: 'x' })
  kit.header(group, { cx: -0.23, cz: hz, count: 15, along: 'x' })

  // WROOM-32 module: PCB base, silver RF shield, antenna kept clear
  kit.block(group, 0.98, 0.035, 0.72, mats.dark, 0.5, 0, 0)
  kit.block(group, 0.84, 0.13, 0.68, mats.silver, 0.4, 0, 0.035)
  kit.label(group, 'ESP32-WROOM-32', 0.62, 0.16, 0.4, 0.17, 0, { color: '#23221f', size: 66 })

  // USB-C/micro USB at left edge, CP2102 bridge, buttons, LEDs
  kit.slab(group, 0.24, 0.105, 0.2, mats.silver, -w / 2 - 0.035, 0.055, 0)
  kit.slab(group, 0.03, 0.055, 0.13, mats.dark, -w / 2 - 0.14, 0.058, 0)
  kit.qfp(group, { x: -0.6, z: 0.09, size: 0.22, pins: 6, label: 'CP2102', h: 0.07 })
  kit.button(group, -0.55, -0.3, 0.13, mats.silver)
  kit.button(group, -0.08, -0.3, 0.13, mats.silver)
  kit.block(group, 0.11, 0.04, 0.13, mats.dark, -0.84, -0.05)
  kit.block(group, 0.075, 0.03, 0.06, mats.cream, -0.7, 0.3)
  kit.led(group, -0.82, 0.28, mats.ledRed, 0.055)
  kit.led(group, -0.3, -0.3, mats.ledBlue, 0.055)
  return group
}

/* ------------------------------------------------------------------ */
/* Arduino Uno R3 — teal board, DIP-28, USB-B, barrel jack, headers   */
/* ------------------------------------------------------------------ */
function buildUno(ctx: Ctx) {
  const { T, reg, kit, mats, def } = ctx
  const w = def.w * U
  const d = def.d * U
  const hw = w / 2
  const hd = d / 2
  const texture = createBoardFace(T, reg, w, d, def.board, (c, p) => {
    trace(c, p, [[-0.85, -0.15], [-0.55, -0.15], [-0.45, -0.05]])
    trace(c, p, [[-0.9, 0.3], [-0.6, 0.3], [-0.4, 0.2]])
    trace(c, p, [[0.8, -0.1], [0.8, -0.85]])
    trace(c, p, [[0.4, 0.3], [0.4, 0.75]])
    trace(c, p, [[0.0, 0.2], [-0.2, 0.4], [-0.2, 0.84]])
    trace(c, p, [[1.0, 0.4], [1.15, 0.4], [1.15, 0.84]])
    trace(c, p, [[0.65, -0.9], [0.65, -0.55], [0.9, -0.45]])
    silk(c, p, 'ARDUINO', -0.15, -0.5, 0.13, { align: 'left' })
    silk(c, p, 'UNO', 0.55, -0.5, 0.24, { align: 'left' })
    silk(c, p, 'DIGITAL (PWM~)', 0.35, -0.79, 0.075)
    silk(c, p, 'POWER', -0.16, 0.79, 0.075)
    silk(c, p, 'ANALOG IN', 0.7, 0.79, 0.07)
    silk(c, p, 'ICSP', -1.02, 0.28, 0.05)
    silk(c, p, 'ON', -0.48, -0.2, 0.045)
    silk(c, p, 'L', 0.0, -0.68, 0.05)
    silk(c, p, 'TX', -0.78, 0.1, 0.045)
    silk(c, p, 'RX', -0.78, 0.2, 0.045)
    const digital8 = -0.164
    const digital10 = 0.752
    for (let i = 0; i < 8; i += 1) {
      silk(c, p, String(i), digital8 + (i - 3.5) * 0.1016, -0.84, 0.05)
    }
    const upper = ['8', '9', '10', '11', '12', '13', 'GND', 'AREF', 'SDA', 'SCL']
    upper.forEach((name, i) => {
      silk(c, p, name, digital10 + (i - 4.5) * 0.1016, -0.84, 0.048)
    })
    for (let i = 0; i < 6; i += 1) {
      silk(c, p, `A${i}`, 0.7 + (i - 2.5) * 0.1016, 0.845, 0.05)
    }
    for (const [x, z] of [
      [-1.24, -0.78],
      [1.24, -0.78],
      [-1.24, 0.78],
      [1.24, 0.78],
    ] as const) {
      silkRing(c, p, x, z, 0.055)
    }
  })
  const { group } = makeBase(ctx, texture)

  // Top headers (digital) and bottom headers (power + analog)
  kit.header(group, { cx: -0.164, cz: -hd + 0.1, count: 8, along: 'x', pinH: 0.21 })
  kit.header(group, { cx: 0.752, cz: -hd + 0.1, count: 10, along: 'x', pinH: 0.21 })
  kit.header(group, { cx: -0.164, cz: hd - 0.1, count: 8, along: 'x', pinH: 0.21 })
  kit.header(group, { cx: 0.7, cz: hd - 0.1, count: 6, along: 'x', pinH: 0.21 })

  // USB-B and barrel jack on the left edge
  kit.slab(group, 0.46, 0.33, 0.44, mats.silver, -hw - 0.1, 0.17, -0.42)
  kit.slab(group, 0.06, 0.2, 0.32, mats.dark, -hw - 0.34, 0.17, -0.42)
  kit.cylX(group, 0.17, 0.36, mats.black, -hw - 0.12, 0.17, 0.58)
  kit.cylX(group, 0.075, 0.03, mats.dark, -hw - 0.31, 0.17, 0.58)

  // ATmega328P DIP-28 in a socket
  kit.block(group, 1.46, 0.03, 0.46, mats.dark, 0.45, 0.15, 0)
  kit.dip(group, { x: 0.45, z: 0.15, length: 1.32, width: 0.36, pins: 14, label: 'ATMEGA328P-PU' })

  // ATmega16U2, ICSP, crystal, reset, passives
  kit.qfp(group, { x: -0.84, z: -0.16, size: 0.25, pins: 8, label: 'MEGA16U2', h: 0.075 })
  kit.header(group, { cx: -1.03, cz: 0.3, count: 3, along: 'x', rows: 2, pinH: 0.17, baseH: 0.08 })
  kit.header(group, { cx: 1.18, cz: 0.55, count: 3, along: 'z', rows: 2, pinH: 0.17, baseH: 0.08 })
  kit.block(group, 0.15, 0.06, 0.08, mats.silver, -0.6, -0.34)
  kit.button(group, -0.3, -0.62, 0.16, mats.silver)
  kit.cyl(group, 0.085, 0.085, 0.18, mats.silver, -0.98, 0.28, 0, 18)
  kit.cyl(group, 0.085, 0.085, 0.18, mats.dark, -0.98, 0.6, 0, 18)
  kit.block(group, 0.16, 0.06, 0.22, mats.dark, -1.05, 0.35)
  kit.led(group, -0.48, -0.2, mats.ledGreen, 0.055)
  kit.led(group, 0.0, -0.65, mats.ledAmber, 0.055)
  kit.led(group, -0.78, 0.15, mats.ledAmber, 0.05)
  kit.led(group, -0.78, 0.25, mats.ledAmber, 0.05)

  for (const [x, z] of [
    [-1.24, -0.78],
    [1.24, -0.78],
    [-1.24, 0.78],
    [1.24, 0.78],
  ] as const) {
    kit.hole(group, x, z, 0.06)
  }
  return group
}

/* ------------------------------------------------------------------ */
/* Raspberry Pi 4 Model B — green board, 40-pin GPIO, overhanging      */
/* Ethernet + USB stacks, USB-C, 2 micro-HDMI, audio jack, BCM2711.   */
/* ------------------------------------------------------------------ */
function buildPi(ctx: Ctx) {
  const { T, reg, kit, mats, def } = ctx
  const w = def.w * U
  const d = def.d * U
  const hw = w / 2
  const hd = d / 2
  const texture = createBoardFace(T, reg, w, d, def.board, (c, p) => {
    trace(c, p, [[-0.3, 0.05], [-0.3, -0.45], [-0.6, -0.45]])
    trace(c, p, [[-0.1, 0.2], [0.25, 0.2], [0.25, -0.8]])
    trace(c, p, [[-0.55, -0.3], [-1.2, -0.3], [-1.2, -0.75]])
    trace(c, p, [[0.2, 0.3], [0.8, 0.3], [0.8, -0.2], [1.1, -0.2]])
    trace(c, p, [[-1.0, 0.6], [-0.5, 0.6], [-0.3, 0.45]])
    trace(c, p, [[0.35, 0.6], [0.35, 0.9], [-0.2, 0.9]])
    silk(c, p, 'Raspberry Pi 4 Model B', -0.9, 0.72, 0.12, { align: 'left' })
    silk(c, p, 'GPIO', -1.52, -0.8, 0.07)
    silk(c, p, 'BCM2711', -0.2, 0.42, 0.08)
    silk(c, p, 'DSI', 0.5, 0.84, 0.055)
    silk(c, p, 'CSI', 0.95, -0.82, 0.055)
    silk(c, p, 'PoE', 0.55, -0.92, 0.05)
    silk(c, p, 'USB-C', -1.42, 0.99, 0.05)
    silk(c, p, 'HDMI', -1.42, 0.25, 0.05, { rotate: Math.PI / 2 })
    silk(c, p, 'AUDIO', -1.45, -0.6, 0.05, { rotate: Math.PI / 2 })
    silkRing(c, p, -1.5, 1.03, 0.05)
    silkRing(c, p, 1.48, -0.98, 0.05)
    silkRing(c, p, 1.48, 1.0, 0.05)
    silkRing(c, p, -1.55, -0.62, 0.05)
  })
  const { group } = makeBase(ctx, texture)

  // 40-pin GPIO header, top-left edge
  kit.header(group, { cx: -0.6, cz: -hd + 0.16, count: 20, along: 'x', rows: 2, pinH: 0.19, baseH: 0.095 })

  // Right edge ports (protruding): Ethernet, USB 3, USB 2 with small gaps
  const px = hw + 0.17
  kit.slab(group, 0.5, 0.42, 0.5, mats.silver, px, 0.21, -0.68)
  kit.slab(group, 0.04, 0.3, 0.34, mats.dark, px + 0.27, 0.2, -0.68)
  kit.slab(group, 0.5, 0.42, 0.44, mats.silver, px, 0.21, 0.02)
  kit.slab(group, 0.04, 0.26, 0.28, mats.ledBlue, px + 0.27, 0.22, 0.02)
  kit.slab(group, 0.5, 0.42, 0.44, mats.silver, px, 0.21, 0.62)
  kit.slab(group, 0.04, 0.26, 0.28, mats.dark, px + 0.27, 0.22, 0.62)

  // Left edge: 2 micro-HDMI, USB-C power, audio jack
  kit.slab(group, 0.22, 0.1, 0.13, mats.silver, -hw - 0.06, 0.05, -0.38)
  kit.slab(group, 0.22, 0.1, 0.13, mats.silver, -hw - 0.06, 0.05, -0.1)
  kit.slab(group, 0.2, 0.1, 0.2, mats.silver, -hw - 0.05, 0.05, 0.85)
  kit.cylX(group, 0.105, 0.2, mats.black, -hw - 0.08, 0.1, 0.5)

  // DSI / CSI flex connectors and SD slot
  kit.block(group, 0.68, 0.05, 0.14, mats.black, 0.85, -hd + 0.24, 0)
  kit.block(group, 0.68, 0.05, 0.14, mats.black, -0.62, hd - 0.24, 0)
  kit.block(group, 0.5, 0.045, 0.14, mats.silver, -1.2, hd - 0.12, 0)
  kit.slab(group, 0.36, 0.02, 0.03, mats.dark, -1.2, 0.05, hd - 0.04)

  // BCM2711 SoC, RF shield, PMIC, crystal, PoE header
  kit.qfp(group, { x: -0.2, z: 0.02, size: 0.52, pins: 12, label: 'BCM2711', h: 0.085 })
  kit.block(group, 0.34, 0.1, 0.26, mats.silver, -1.28, -0.65, 0)
  kit.qfp(group, { x: -1.2, z: 0.55, size: 0.22, pins: 6, label: 'PMIC', h: 0.07 })
  kit.block(group, 0.18, 0.05, 0.08, mats.silver, 0.05, 0.35)
  kit.header(group, { cx: 0.55, cz: -0.94, count: 4, along: 'x', rows: 2, pinH: 0.14, baseH: 0.07 })
  kit.block(group, 0.3, 0.08, 0.3, mats.black, 0.6, 0.42, 0)

  for (const [x, z] of [
    [-1.55, 1.03],
    [1.48, -0.98],
    [1.48, 1.0],
    [-1.55, -0.62],
  ] as const) {
    kit.hole(group, x, z, 0.055)
  }
  return group
}

function buildBoard(THREE: ThreeNS, variant: BenchBoardId, reg: Reg) {
  const def = BOARDS[variant]
  const mats = createMaterials(THREE, reg, def.board)
  const kit = createKit(THREE, reg, mats)
  const ctx: Ctx = { T: THREE, reg, kit, mats, def }
  let model: Three.Group
  switch (variant) {
    case 'stm32f103':
      model = buildBluePill(ctx)
      break
    case 'stm32f407':
      model = buildSpark(ctx)
      break
    case 'esp32':
      model = buildEsp32(ctx)
      break
    case 'arduinoUno':
      model = buildUno(ctx)
      break
    case 'raspberryPi':
      model = buildPi(ctx)
      break
  }
  return { model, mats }
}

/**
 * Interactive three.js board models: each variant is built from its real
 * layout cues (Blue Pill, RT-Spark Spark-1, ESP32 DevKit, Arduino Uno,
 * Raspberry Pi 4) with the right board colour, headers, chips and ports.
 * Pointer tilts the board; idle drift is disabled under reduced motion, and
 * rendering pauses offscreen. Three.js loads via a dynamic import.
 */
export function Bench3D({ variant }: { variant: BenchBoardId }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    let disposed = false
    let cleanup = () => {}

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    import('three')
      .then((THREE) => {
        if (disposed || !mount) return

        let renderer: InstanceType<typeof THREE.WebGLRenderer>
        try {
          renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' })
        } catch {
          setFailed(true)
          return
        }

        const width = mount.clientWidth || 360
        const height = mount.clientHeight || 220
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(width, height, false)
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        renderer.domElement.style.display = 'block'
        mount.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100)
        camera.position.set(0, 4.7, 6.2)
        camera.lookAt(0, 0.2, 0)

        const group = new THREE.Group()
        group.rotation.x = 0.1
        scene.add(group)

        const isDark = () => document.documentElement.classList.contains('dark')
        const ink = () => (isDark() ? 0xf4efe2 : 0x17140f)
        const card = () => (isDark() ? 0x1a1712 : 0xfbf7ec)

        const disposables: Array<{ dispose: () => void }> = []
        const reg: Reg = (item) => {
          disposables.push(item)
          return item
        }

        const { model, mats } = buildBoard(THREE, variant, reg)
        const bbox = new THREE.Box3().setFromObject(model)
        const size = bbox.getSize(new THREE.Vector3())
        const center = bbox.getCenter(new THREE.Vector3())
        const fit = Math.min(4.3 / Math.max(size.x, 0.01), 3.15 / Math.max(size.z, 0.01))
        model.scale.setScalar(fit)
        model.position.set(-center.x * fit, 0.02 - bbox.min.y * fit, -center.z * fit)
        group.add(model)

        // Notebook print mat under the board
        const mw = size.x * fit + 0.62
        const md = size.z * fit + 0.62
        const matMesh = new THREE.Mesh(
          reg(new THREE.BoxGeometry(mw, 0.16, md)),
          reg(new THREE.MeshStandardMaterial({ color: card(), roughness: 0.95, metalness: 0 })),
        )
        matMesh.position.y = -0.08
        group.add(matMesh)

        const edge = new THREE.LineSegments(
          reg(new THREE.EdgesGeometry(new THREE.BoxGeometry(mw, 0.16, md))),
          reg(new THREE.LineBasicMaterial({ color: ink() })),
        )
        edge.position.y = -0.08
        group.add(edge)

        scene.add(new THREE.AmbientLight(0xffffff, 1.55))
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.3)
        keyLight.position.set(4, 8, 5)
        scene.add(keyLight)
        const rimLight = new THREE.DirectionalLight(0xe9b64b, 1.1)
        rimLight.position.set(-5, 3, -4)
        scene.add(rimLight)

        let targetX = 0
        let targetY = 0
        let curX = 0
        let curY = 0
        let raf = 0
        let visible = true
        let start = performance.now()

        const draw = (now: number) => {
          const t = (now - start) / 1000
          curX += (targetX - curX) * 0.08
          curY += (targetY - curY) * 0.08
          group.rotation.x = 0.1 + curX
          group.rotation.y = curY + (reduced ? 0 : Math.sin(t * 0.4) * 0.14)
          if (!reduced) {
            const pulse = 0.65 + Math.sin(t * 2.6) * 0.35
            mats.ledAmber.emissiveIntensity = 0.45 + pulse * 0.9
            mats.ledGreen.emissiveIntensity = 0.4 + pulse * 0.6
          }
          renderer.render(scene, camera)
        }

        const loop = (now: number) => {
          if (disposed) return
          draw(now)
          raf = requestAnimationFrame(loop)
        }

        const onPointerMove = (event: PointerEvent) => {
          if (reduced) return
          const rect = mount.getBoundingClientRect()
          const nx = (event.clientX - rect.left) / rect.width - 0.5
          const ny = (event.clientY - rect.top) / rect.height - 0.5
          targetY = nx * 0.85
          targetX = ny * 0.45
          if (!raf) draw(performance.now())
        }
        const onPointerLeave = () => {
          targetX = 0
          targetY = 0
        }

        mount.addEventListener('pointermove', onPointerMove)
        mount.addEventListener('pointerleave', onPointerLeave)

        const resize = () => {
          const w = mount.clientWidth || width
          const h = mount.clientHeight || height
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          if (reduced || !raf) draw(performance.now())
        }
        const ro = new ResizeObserver(resize)
        ro.observe(mount)

        const paintTheme = () => {
          ;(matMesh.material as InstanceType<typeof THREE.MeshStandardMaterial>).color.setHex(card())
          ;(edge.material as InstanceType<typeof THREE.LineBasicMaterial>).color.setHex(ink())
          if (!raf) renderer.render(scene, camera)
        }
        const mo = new MutationObserver(paintTheme)
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

        const onVisibility = () => {
          visible = !document.hidden
          if (!visible && raf) {
            cancelAnimationFrame(raf)
            raf = 0
          } else if (visible && !reduced && !raf) {
            raf = requestAnimationFrame(loop)
          }
        }
        document.addEventListener('visibilitychange', onVisibility)

        draw(performance.now())
        if (!reduced) raf = requestAnimationFrame(loop)

        cleanup = () => {
          if (raf) cancelAnimationFrame(raf)
          ro.disconnect()
          mo.disconnect()
          document.removeEventListener('visibilitychange', onVisibility)
          mount.removeEventListener('pointermove', onPointerMove)
          mount.removeEventListener('pointerleave', onPointerLeave)
          for (const item of disposables) item.dispose()
          renderer.dispose()
          if (renderer.domElement.parentNode === mount) mount.removeChild(renderer.domElement)
        }
      })
      .catch(() => {
        if (!disposed) setFailed(true)
      })

    return () => {
      disposed = true
      cleanup()
    }
  }, [variant])

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Cpu aria-hidden className="size-12 text-primary" />
      </div>
    )
  }

  return (
    <div
      ref={mountRef}
      role="img"
      aria-label="Interactive 3D model of the selected embedded board. Pins, chips, ports and status LEDs."
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  )
}
