'use client'

import { useEffect } from 'react'
import * as THREE from 'three'

/** Soft round sprite so points render as dots instead of perspective-scaled squares. */
function makeDotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 32
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.5, 'rgba(255,255,255,.8)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 32, 32)
  return new THREE.CanvasTexture(c)
}

/**
 * Page-wide background scene (desktop only) + the hero sphere.
 * Loaded lazily (see ClientInteractions) so Three.js never blocks first paint.
 */
export default function Scene3D() {
  useEffect(() => {
    const disposers: Array<() => void> = []
    const isDesktop = window.innerWidth >= 768
    const dpr = Math.min(window.devicePixelRatio, 1.5)
    const dot = makeDotTexture()
    disposers.push(() => dot.dispose())

    // ──────────────── BACKGROUND (desktop only) ────────────────
    const canvas = document.getElementById('canvas') as HTMLCanvasElement | null
    if (canvas && isDesktop) {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' })
      renderer.debug.checkShaderErrors = process.env.NODE_ENV !== 'production' // the check stalls the main thread
      renderer.setPixelRatio(dpr)
      renderer.setSize(innerWidth, innerHeight)

      const scene = new THREE.Scene()
      scene.fog = new THREE.FogExp2(0x070b14, 0.015)
      const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 1000)
      camera.position.set(0, 0, 22)

      const N = 1200
      const pos = new Float32Array(N * 3)
      const col = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 80
        pos[i * 3 + 1] = (Math.random() - 0.5) * 80
        pos[i * 3 + 2] = (Math.random() - 0.5) * 60
        const t = Math.random()
        // Soft steel blue through to silver.
        col[i * 3] = t * 0.48 + (1 - t) * 0.80
        col[i * 3 + 1] = t * 0.65 + (1 - t) * 0.84
        col[i * 3 + 2] = t * 0.85 + (1 - t) * 0.90
      }
      const pGeo = new THREE.BufferGeometry()
      pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
      pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3))
      const pMat = new THREE.PointsMaterial({
        size: 3, // pixels (sizeAttenuation off) – never balloons when the camera moves in
        map: dot,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        sizeAttenuation: false,
        depthWrite: false,
      })
      const pts = new THREE.Points(pGeo, pMat)
      scene.add(pts)

      const shapes = [
        { geo: new THREE.IcosahedronGeometry(3.2, 0), color: 0x7aa7d9, pos: [-13, 5, -14], spd: [0.003, 0.005, 0.001] },
        { geo: new THREE.TorusGeometry(2.8, 0.6, 12, 72), color: 0x8fa9c4, pos: [13, -4, -10], spd: [0.002, 0.004, 0.003] },
        { geo: new THREE.OctahedronGeometry(2.8, 0), color: 0xd5dde8, pos: [9, 9, -20], spd: [0.005, 0.002, 0.004] },
        { geo: new THREE.TetrahedronGeometry(2.2, 0), color: 0x7aa7d9, pos: [-11, -9, -18], spd: [0.004, 0.003, 0.002] },
        { geo: new THREE.TorusKnotGeometry(1.6, 0.42, 60, 12), color: 0x8fa9c4, pos: [2, -12, -26], spd: [0.002, 0.006, 0.001] },
        { geo: new THREE.DodecahedronGeometry(2, 0), color: 0x7aa7d9, pos: [-6, 12, -22], spd: [0.003, 0.002, 0.005] },
      ]
      const meshes = shapes.map(cfg => {
        const m = new THREE.Mesh(
          cfg.geo,
          new THREE.MeshBasicMaterial({ color: cfg.color, wireframe: true, transparent: true, opacity: 0.16 }),
        )
        m.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2])
        m.userData.spd = cfg.spd
        scene.add(m)
        return m
      })

      let pmx = 0, pmy = 0, scrolled = 0
      const onMouse = (e: MouseEvent) => {
        pmx = (e.clientX / innerWidth - 0.5) * 2
        pmy = (e.clientY / innerHeight - 0.5) * 2
      }
      const onScroll = () => { scrolled = window.scrollY }
      document.addEventListener('mousemove', onMouse, { passive: true })
      window.addEventListener('scroll', onScroll, { passive: true })

      let raf = 0
      let tVal = 0
      const animate = () => {
        raf = requestAnimationFrame(animate)
        tVal += 0.004
        pts.rotation.y = tVal * 0.04
        pts.rotation.x = tVal * 0.016
        meshes.forEach((m, i) => {
          const s = m.userData.spd as number[]
          m.rotation.x += s[0]
          m.rotation.y += s[1]
          m.rotation.z += s[2]
          m.position.y += Math.sin(tVal + i) * 0.002
        })
        camera.position.x += (pmx * 3.5 - camera.position.x) * 0.022
        camera.position.y += (-pmy * 2.5 - camera.position.y) * 0.022
        camera.position.z = 22 - Math.min(scrolled * 0.008, 14)
        camera.lookAt(scene.position)
        renderer.render(scene, camera)
      }
      const start = () => { if (!raf) animate() }
      const stop = () => { cancelAnimationFrame(raf); raf = 0 }
      const onVis = () => (document.hidden ? stop() : start())
      document.addEventListener('visibilitychange', onVis)
      start()

      const onResize = () => {
        camera.aspect = innerWidth / innerHeight
        camera.updateProjectionMatrix()
        renderer.setSize(innerWidth, innerHeight)
      }
      window.addEventListener('resize', onResize)
      requestAnimationFrame(() => canvas.classList.add('ready'))

      disposers.push(() => {
        stop()
        document.removeEventListener('mousemove', onMouse)
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onResize)
        document.removeEventListener('visibilitychange', onVis)
        pGeo.dispose(); pMat.dispose()
        meshes.forEach(m => { m.geometry.dispose(); (m.material as THREE.Material).dispose() })
        renderer.dispose()
        canvas.classList.remove('ready')
      })
    }

    // ──────────────── HERO ────────────────
    const heroCanvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null
    const initHero = () => {
      if (!heroCanvas?.parentElement || heroCanvas.parentElement.clientWidth <= 0) return
      const hW = heroCanvas.clientWidth || 480
      const hH = heroCanvas.clientHeight || 480

      const hRenderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true })
      hRenderer.debug.checkShaderErrors = process.env.NODE_ENV !== 'production'
      hRenderer.setPixelRatio(dpr)
      hRenderer.setSize(hW, hH)

      const hScene = new THREE.Scene()
      const hCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100)
      hCamera.position.z = 14
      const disposables: Array<{ dispose(): void }> = []
      const mat = (p: THREE.MeshBasicMaterialParameters) => {
        const m = new THREE.MeshBasicMaterial(p)
        disposables.push(m)
        return m
      }
      const geo = <T extends THREE.BufferGeometry>(g: T) => { disposables.push(g); return g }

      const morphGeo = geo(new THREE.IcosahedronGeometry(4, 4))
      const morphPos = morphGeo.attributes.position.array as Float32Array
      const origPos = new Float32Array(morphPos.length)
      origPos.set(morphPos)
      const morphMesh = new THREE.Mesh(morphGeo, mat({ color: 0x7aa7d9, wireframe: true, transparent: true, opacity: 0.18 }))
      hScene.add(morphMesh)

      const innerMesh = new THREE.Mesh(geo(new THREE.IcosahedronGeometry(2.8, 2)), mat({ color: 0xd5dde8, wireframe: true, transparent: true, opacity: 0.1 }))
      hScene.add(innerMesh)

      const ring1 = new THREE.Mesh(geo(new THREE.TorusGeometry(5.6, 0.035, 8, 120)), mat({ color: 0x7aa7d9, transparent: true, opacity: 0.4 }))
      ring1.rotation.x = Math.PI / 3
      hScene.add(ring1)
      const ring2 = new THREE.Mesh(geo(new THREE.TorusGeometry(5.1, 0.025, 8, 120)), mat({ color: 0x8fa9c4, transparent: true, opacity: 0.28 }))
      ring2.rotation.x = -Math.PI / 4
      ring2.rotation.y = Math.PI / 5
      hScene.add(ring2)
      const ring3 = new THREE.Mesh(geo(new THREE.TorusGeometry(6.2, 0.018, 8, 120)), mat({ color: 0xd5dde8, transparent: true, opacity: 0.18 }))
      ring3.rotation.x = Math.PI / 7
      ring3.rotation.z = Math.PI / 4
      hScene.add(ring3)

      const cloudCount = 220
      const cloudPos = new Float32Array(cloudCount * 3)
      for (let i = 0; i < cloudCount; i++) {
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = 5.5 + Math.random() * 2.5
        cloudPos[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        cloudPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        cloudPos[i * 3 + 2] = r * Math.cos(phi)
      }
      const cloudGeo = geo(new THREE.BufferGeometry())
      cloudGeo.setAttribute('position', new THREE.BufferAttribute(cloudPos, 3))
      const cloudMat = new THREE.PointsMaterial({ size: 0.12, map: dot, color: 0x7aa7d9, transparent: true, opacity: 0.75, sizeAttenuation: true, depthWrite: false })
      disposables.push(cloudMat)
      const cloud = new THREE.Points(cloudGeo, cloudMat)
      hScene.add(cloud)

      const redGeo = geo(new THREE.SphereGeometry(0.22, 10, 10))
      const orbiters = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map(offset => {
        const sm = new THREE.Mesh(redGeo, mat({ color: 0x8fa9c4, transparent: true, opacity: 0.9 }))
        hScene.add(sm)
        return { mesh: sm, offset }
      })
      const goldGeo = geo(new THREE.SphereGeometry(0.14, 8, 8))
      const goldOrbiters = [0, Math.PI / 1.5, Math.PI].map(offset => {
        const sm = new THREE.Mesh(goldGeo, mat({ color: 0xd5dde8, transparent: true, opacity: 0.8 }))
        hScene.add(sm)
        return { mesh: sm, offset }
      })

      let hmx = 0, hmy = 0
      const onHeroMouse = (e: MouseEvent) => {
        hmx = (e.clientX / innerWidth - 0.5) * 2
        hmy = (e.clientY / innerHeight - 0.5) * 2
      }
      document.addEventListener('mousemove', onHeroMouse, { passive: true })

      let ht = 0
      let heroRaf = 0
      const animateHero = () => {
        heroRaf = requestAnimationFrame(animateHero)
        ht += 0.005

        for (let i = 0; i < origPos.length; i += 3) {
          const x = origPos[i], y = origPos[i + 1], z = origPos[i + 2]
          const d = Math.sin(x * 1.4 + ht) * Math.cos(y * 1.4 + ht * 0.8) * Math.sin(z * 1.2 + ht * 1.1)
          const scale = 1 + d * 0.14
          morphPos[i] = x * scale
          morphPos[i + 1] = y * scale
          morphPos[i + 2] = z * scale
        }
        // MeshBasicMaterial ignores normals, so no computeVertexNormals() per frame.
        morphGeo.attributes.position.needsUpdate = true

        morphMesh.rotation.y = ht * 0.25
        morphMesh.rotation.x = ht * 0.12
        innerMesh.rotation.y = -ht * 0.2
        innerMesh.rotation.x = ht * 0.1
        ring1.rotation.z = ht * 0.28
        ring2.rotation.z = -ht * 0.18
        ring2.rotation.x = -Math.PI / 4 + Math.sin(ht * 0.4) * 0.08
        ring3.rotation.z = ht * 0.12
        cloud.rotation.y = ht * 0.06
        cloud.rotation.x = ht * 0.03

        orbiters.forEach(({ mesh, offset }) => {
          const a = ht * 0.7 + offset
          mesh.position.set(Math.cos(a) * 5.8, Math.sin(a * 0.5) * 1.4, Math.sin(a) * 5.8)
        })
        goldOrbiters.forEach(({ mesh, offset }) => {
          const a = ht * 1.1 + offset
          mesh.position.set(Math.cos(a) * 4.8, Math.cos(a * 0.7) * 4.2, Math.sin(a) * 2.2)
        })

        hScene.rotation.x += (-hmy * 0.12 - hScene.rotation.x) * 0.04
        hScene.rotation.y += (hmx * 0.16 - hScene.rotation.y) * 0.04
        hRenderer.render(hScene, hCamera)
      }

      // Only animate while the hero is on screen and the tab is visible.
      let inView = true
      const sync = () => {
        const run = inView && !document.hidden
        if (run && !heroRaf) animateHero()
        else if (!run && heroRaf) { cancelAnimationFrame(heroRaf); heroRaf = 0 }
      }
      const heroIO = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync() })
      heroIO.observe(heroCanvas)
      document.addEventListener('visibilitychange', sync)
      sync()

      const onHeroResize = () => {
        const el = heroCanvas.parentElement
        if (!el) return
        const s = el.clientWidth
        if (s > 0) hRenderer.setSize(s, s)
      }
      window.addEventListener('resize', onHeroResize)
      requestAnimationFrame(() => heroCanvas.classList.add('ready'))

      disposers.push(() => {
        cancelAnimationFrame(heroRaf)
        heroRaf = 0
        heroIO.disconnect()
        document.removeEventListener('mousemove', onHeroMouse)
        document.removeEventListener('visibilitychange', sync)
        window.removeEventListener('resize', onHeroResize)
        disposables.forEach(d => d.dispose())
        hRenderer.dispose()
        heroCanvas.classList.remove('ready')
      })
    }

    // Set the sphere up in its own task, so the two WebGL scenes don't block the page back to back.
    const heroTimer = window.setTimeout(initHero, 80)

    return () => { clearTimeout(heroTimer); disposers.forEach(d => d()) }
  }, [])

  return null
}
