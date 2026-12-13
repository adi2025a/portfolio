import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'
import { projects } from '../data'

export type RoboMood = 'happy' | 'explaining' | 'grumpy' | 'excited'

interface RoboCompanionProps {
  activeSection: string
  activeProjectIndex: number
  boringMode?: boolean
  onReturnToInteresting?: () => void
}

interface Waypoint {
  xNorm: number
  yNorm: number
  scale: number
  yaw: number
}

const PROJECT_HOST_LINES: Record<string, string> = {
  'sentinel-rag':
    'First up: Sentinel RAG. Aditya built this security-first RAG framework to stop prompt injection and retrieval poisoning before they reach the LLM.',
  krypton:
    'Next is Krypton — his multi-agent crypto trading assistant that streams live market indicators, news sentiment, and strategy signals in real time.',
  'pid-threat-taxonomy':
    'Here is his Prompt Injection research: Aditya uses K-Means clustering and FAISS vector search to classify attack prompts into six threat categories.',
  'vectra-orbit':
    'And this is Vectra-Orbit — a sub-second AI voice calling platform with Silero VAD barge-in handling, Groq Whisper, Llama 3.3 70B, and Twilio telephony.',
}

const SECTION_HOST_LINES: Record<string, { label: string; text: string }> = {
  hero: {
    label: 'TOOTHLESS',
    text: "Hey there! I'm Toothless, your guide to Aditya Singh's portfolio. Scroll down and I'll walk you through his AI systems, research, and engineering work.",
  },
  'works-index': {
    label: 'PROJECT ARCHIVE',
    text: 'Here is Aditya’s full project ledger. Click any row to open its visual preview and architecture breakdown.',
  },
  experience: {
    label: 'EXPERIENCE',
    text: 'From SoftEdge Solutions to The Spiritual Company and SISGAIN — Aditya designs production RAG pipelines, voice agents, and LLM workflows.',
  },
  hackathons: {
    label: 'HACKATHONS',
    text: 'Top 20 Finalist at HackRx 6.0 out of 400+ teams, and Best Use of AI Winner at QubitX 2025 for his smart-helmet ML system.',
  },
  trajectory: {
    label: 'TRAJECTORY & CERTS',
    text: '2023 to Present: Python, 150+ DSA problems, Deep Learning, AI Security, plus Generative AI & Data Science certifications.',
  },
  stack: {
    label: 'TECHNICAL STACK',
    text: 'PyTorch, LangChain, LangGraph, FastAPI, FAISS, and Docker — the core toolkit powering his production AI architectures.',
  },
  contact: {
    label: 'INQUIRE',
    text: 'Want to build intelligent systems with Aditya? Grab his email or connect via GitHub and LinkedIn right here.',
  },
  finale: {
    label: 'TOOTHLESS',
    text: 'After all this amazing work and projects, Aditya says that "I" am his greatest creation.',
  },
}

function getWaypoint(
  activeSection: string,
  isDesktop: boolean,
  isCenterStage: boolean,
  boringMode: boolean,
): Waypoint {
  if (boringMode) {
    return {
      xNorm: isDesktop ? 0.87 : 0.82,
      yNorm: isDesktop ? 0.78 : 0.82,
      scale: isDesktop ? 0.72 : 0.52,
      yaw: 0.26,
    }
  }

  if (activeSection === 'finale') {
    return {
      xNorm: 0.5,
      yNorm: isDesktop ? 0.42 : 0.38,
      scale: isDesktop ? 1.38 : 0.94,
      yaw: 0,
    }
  }

  if (isCenterStage) {
    return {
      xNorm: 0.5,
      yNorm: isDesktop ? 0.42 : 0.38,
      scale: isDesktop ? 1.38 : 0.92,
      yaw: 0,
    }
  }

  if (!isDesktop) {
    if (activeSection === 'hero') {
      return { xNorm: 0.78, yNorm: 0.22, scale: 0.65, yaw: -0.2 }
    }
    return { xNorm: 0.84, yNorm: 0.82, scale: 0.52, yaw: -0.25 }
  }

  if (activeSection === 'hero') {
    return { xNorm: 0.74, yNorm: 0.45, scale: 1.18, yaw: -0.28 }
  }
  return { xNorm: 0.86, yNorm: 0.74, scale: 0.74, yaw: -0.32 }
}

function readRoboTheme() {
  const styles = getComputedStyle(document.documentElement)
  const get = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback

  return {
    body: get('--robo-body', '#ededf0'),
    trim: get('--robo-trim', '#9a9aa4'),
    visor: get('--robo-visor', '#0b0c10'),
    eye: get('--robo-eye', '#ffffff'),
    accent: get('--robo-accent', '#7dd3fc'),
  }
}

export const RoboCompanion: React.FC<RoboCompanionProps> = ({
  activeSection,
  activeProjectIndex,
  boringMode = false,
  onReturnToInteresting,
}) => {
  const mountRef = useRef<HTMLDivElement>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)
  const [welcomeBack, setWelcomeBack] = useState(false)
  const prevBoringRef = useRef(boringMode)
  const shouldReduceMotion = useReducedMotion() ?? false

  const isCenterStage = false

  // Trigger a cheerful welcome-back message when exiting boring mode
  useEffect(() => {
    const wasBoring = prevBoringRef.current
    prevBoringRef.current = boringMode

    if (wasBoring && !boringMode) {
      let clearTimer = 0
      const startTimer = window.setTimeout(() => {
        setHidden(false)
        setWelcomeBack(true)
        clearTimer = window.setTimeout(() => {
          setWelcomeBack(false)
        }, 3200)
      }, 0)
      return () => {
        window.clearTimeout(startTimer)
        window.clearTimeout(clearTimer)
      }
    }
  }, [boringMode])

  const currentProject = projects[activeProjectIndex] ?? projects[0]
  const narration = boringMode
    ? {
        label: 'BORING MODE',
        text: 'Fine… here is the boring portfolio.',
      }
    : welcomeBack
      ? {
          label: 'WELCOME BACK',
          text: "Haha, welcome back! Now let's explore Aditya's work properly.",
        }
      : activeSection === 'works'
        ? {
            label: `PROJECT ${String(activeProjectIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`,
            text:
              PROJECT_HOST_LINES[currentProject.id] ??
              `${currentProject.title} — ${currentProject.description}`,
          }
        : SECTION_HOST_LINES[activeSection] ?? SECTION_HOST_LINES.hero

  const mood: RoboMood = boringMode
    ? 'grumpy'
    : welcomeBack || isCenterStage || activeSection === 'finale'
      ? 'excited'
      : activeSection === 'hero' || activeSection === 'contact'
        ? 'happy'
        : 'explaining'

  const [streamState, setStreamState] = useState<{ target: string; count: number }>({
    target: '',
    count: 0,
  })

  useEffect(() => {
    if (shouldReduceMotion) return

    const words = narration.text.split(' ')
    let wordIndex = 0

    const timer = window.setInterval(() => {
      wordIndex += 1
      setStreamState({ target: narration.text, count: wordIndex })
      if (wordIndex >= words.length) {
        window.clearInterval(timer)
      }
    }, 55)

    return () => window.clearInterval(timer)
  }, [narration.text, shouldReduceMotion])

  const allWords = narration.text.split(' ')
  const visibleWordCount = shouldReduceMotion
    ? allWords.length
    : streamState.target === narration.text
      ? streamState.count
      : 0
  const streamedText = allWords.slice(0, visibleWordCount).join(' ')
  const isStreaming = !shouldReduceMotion && visibleWordCount < allWords.length

  const stateRef = useRef({
    activeSection,
    activeProjectIndex,
    isDesktop: true,
    hidden: false,
    isCenterStage: false,
    boringMode: false,
    mood: 'happy' as RoboMood,
    isStreaming: false,
    mouseX: 0,
    mouseY: 0,
    hopImpulse: 0,
  })

  useEffect(() => {
    const prevSec = stateRef.current.activeSection
    const prevProj = stateRef.current.activeProjectIndex
    const prevBoring = stateRef.current.boringMode
    if (prevSec !== activeSection || prevProj !== activeProjectIndex || prevBoring !== boringMode) {
      stateRef.current.hopImpulse = boringMode ? 0 : 1
    }
    stateRef.current.activeSection = activeSection
    stateRef.current.activeProjectIndex = activeProjectIndex
    stateRef.current.hidden = hidden
    stateRef.current.isCenterStage = isCenterStage
    stateRef.current.boringMode = boringMode
    stateRef.current.mood = mood
    stateRef.current.isStreaming = isStreaming
  }, [activeSection, activeProjectIndex, hidden, isCenterStage, boringMode, mood, isStreaming])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => {
      setIsDesktop(mq.matches)
      stateRef.current.isDesktop = mq.matches
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      stateRef.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1
      stateRef.current.mouseY = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.set(0, 0, 10)

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    container.appendChild(renderer.domElement)

    const ambient = new THREE.AmbientLight(0xffffff, 0.75)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xfff8f0, 1.8)
    keyLight.position.set(4.5, 6.5, 7)
    scene.add(keyLight)

    const fillLight = new THREE.DirectionalLight(0xdbeafe, 0.65)
    fillLight.position.set(-5, 1, 5)
    scene.add(fillLight)

    const theme = readRoboTheme()

    const rimLight = new THREE.DirectionalLight(new THREE.Color(theme.accent), 1.15)
    rimLight.position.set(-4.5, 4, -5)
    scene.add(rimLight)

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(theme.body),
      roughness: 0.24,
      metalness: 0.14,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
    })
    const trimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(theme.trim),
      roughness: 0.3,
      metalness: 0.78,
    })
    const visorMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(theme.visor),
      roughness: 0.08,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    })
    const eyeMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.eye),
    })
    const accentMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.accent),
    })
    const exhaustMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme.accent),
      transparent: true,
      opacity: 0.65,
    })

    const syncTheme = () => {
      const next = readRoboTheme()
      bodyMat.color.set(next.body)
      trimMat.color.set(next.trim)
      visorMat.color.set(next.visor)
      eyeMat.color.set(next.eye)
      accentMat.color.set(next.accent)
      exhaustMat.color.set(next.accent)
      rimLight.color.set(next.accent)
    }
    const themeObserver = new MutationObserver(syncTheme)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['style', 'class'],
    })

    const robot = new THREE.Group()
    scene.add(robot)

    const underGlow = new THREE.PointLight(new THREE.Color(theme.accent), 0.9, 3.2)
    underGlow.position.set(0, -1.05, 0.2)
    robot.add(underGlow)

    // --- Torso Group ---
    const torsoGroup = new THREE.Group()
    robot.add(torsoGroup)

    const torsoMesh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.41, 0.4, 18, 32),
      bodyMat,
    )
    torsoMesh.position.y = -0.18
    torsoGroup.add(torsoMesh)

    const beltMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.39, 0.032, 12, 36),
      trimMat,
    )
    beltMesh.rotation.x = Math.PI / 2
    beltMesh.position.y = -0.4
    torsoGroup.add(beltMesh)

    const collarMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.26, 0.052, 14, 32),
      trimMat,
    )
    collarMesh.rotation.x = Math.PI / 2
    collarMesh.position.y = 0.25
    torsoGroup.add(collarMesh)

    const chestPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.04, 24),
      visorMat,
    )
    chestPlate.rotation.x = Math.PI / 2
    chestPlate.position.set(0, -0.07, 0.39)
    torsoGroup.add(chestPlate)

    const chestBezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.155, 0.018, 12, 28),
      trimMat,
    )
    chestBezel.position.set(0, -0.07, 0.41)
    torsoGroup.add(chestBezel)

    const coreMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 18, 18),
      accentMat,
    )
    coreMesh.scale.set(1, 1, 0.45)
    coreMesh.position.set(0, -0.07, 0.415)
    torsoGroup.add(coreMesh)

    // Mini Jetpack
    const packMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.36, 0.16),
      trimMat,
    )
    packMesh.position.set(0, -0.12, -0.38)
    torsoGroup.add(packMesh)

    const nozzleGeo = new THREE.CylinderGeometry(0.055, 0.075, 0.1, 16)
    const leftNozzle = new THREE.Mesh(nozzleGeo, visorMat)
    leftNozzle.position.set(-0.09, -0.34, -0.39)
    torsoGroup.add(leftNozzle)

    const rightNozzle = new THREE.Mesh(nozzleGeo, visorMat)
    rightNozzle.position.set(0.09, -0.34, -0.39)
    torsoGroup.add(rightNozzle)

    const exhaustGeo = new THREE.ConeGeometry(0.06, 0.2, 14)
    const leftExhaust = new THREE.Mesh(exhaustGeo, exhaustMat)
    leftExhaust.rotation.x = Math.PI
    leftExhaust.position.set(-0.09, -0.47, -0.39)
    torsoGroup.add(leftExhaust)

    const rightExhaust = new THREE.Mesh(exhaustGeo, exhaustMat)
    rightExhaust.rotation.x = Math.PI
    rightExhaust.position.set(0.09, -0.47, -0.39)
    torsoGroup.add(rightExhaust)

    // Anti-gravity rings
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.35, 0.026, 12, 40),
      accentMat,
    )
    innerRing.rotation.x = Math.PI / 2
    innerRing.position.y = -0.8
    torsoGroup.add(innerRing)

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.018, 10, 44),
      trimMat,
    )
    outerRing.rotation.x = Math.PI / 2 + 0.16
    outerRing.position.y = -0.82
    torsoGroup.add(outerRing)

    // --- Head Group + Facial Expression Rig ---
    const headGroup = new THREE.Group()
    headGroup.position.y = 0.64
    robot.add(headGroup)

    const headMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.47, 32, 28),
      bodyMat,
    )
    headMesh.scale.set(1.14, 0.94, 0.96)
    headGroup.add(headMesh)

    const visorMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.43, 28, 24),
      visorMat,
    )
    visorMesh.scale.set(1.03, 0.72, 0.74)
    visorMesh.position.set(0, -0.02, 0.175)
    headGroup.add(visorMesh)

    const visorRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.022, 12, 36),
      trimMat,
    )
    visorRim.scale.set(1.15, 0.82, 0.6)
    visorRim.position.set(0, -0.02, 0.31)
    headGroup.add(visorRim)

    // Eyes
    const eyeGeo = new THREE.CapsuleGeometry(0.052, 0.068, 10, 16)
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat)
    leftEye.position.set(-0.155, 0.01, 0.475)
    headGroup.add(leftEye)

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat)
    rightEye.position.set(0.155, 0.01, 0.475)
    headGroup.add(rightEye)

    // Expressive Eyebrows (tilt inward for grumpy, lift for excited/happy)
    const browGeo = new THREE.CapsuleGeometry(0.018, 0.095, 6, 10)
    const leftBrow = new THREE.Mesh(browGeo, accentMat)
    leftBrow.rotation.z = Math.PI / 2
    leftBrow.position.set(-0.155, 0.125, 0.465)
    headGroup.add(leftBrow)

    const rightBrow = new THREE.Mesh(browGeo, accentMat)
    rightBrow.rotation.z = Math.PI / 2
    rightBrow.position.set(0.155, 0.125, 0.465)
    headGroup.add(rightBrow)

    // Expressive Mouth Arc (smiles upward, frowns downward in grumpy mode)
    const mouthMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.016, 10, 24, Math.PI),
      accentMat,
    )
    mouthMesh.position.set(0, -0.095, 0.475)
    mouthMesh.rotation.z = Math.PI // Bottom-half U-smile by default
    headGroup.add(mouthMesh)

    // Cheek nodes
    const cheekGeo = new THREE.SphereGeometry(0.024, 10, 10)
    const leftCheek = new THREE.Mesh(cheekGeo, accentMat)
    leftCheek.position.set(-0.27, -0.09, 0.41)
    headGroup.add(leftCheek)

    const rightCheek = new THREE.Mesh(cheekGeo, accentMat)
    rightCheek.position.set(0.27, -0.09, 0.41)
    headGroup.add(rightCheek)

    // Ear pods + audio rings
    const earGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.085, 22)
    const earRingGeo = new THREE.TorusGeometry(0.125, 0.015, 10, 24)

    const leftEar = new THREE.Mesh(earGeo, trimMat)
    leftEar.rotation.z = Math.PI / 2
    leftEar.position.set(-0.54, 0, 0)
    headGroup.add(leftEar)

    const leftEarRing = new THREE.Mesh(earRingGeo, accentMat)
    leftEarRing.rotation.y = Math.PI / 2
    leftEarRing.position.set(-0.585, 0, 0)
    headGroup.add(leftEarRing)

    const rightEar = new THREE.Mesh(earGeo, trimMat)
    rightEar.rotation.z = Math.PI / 2
    rightEar.position.set(0.54, 0, 0)
    headGroup.add(rightEar)

    const rightEarRing = new THREE.Mesh(earRingGeo, accentMat)
    rightEarRing.rotation.y = Math.PI / 2
    rightEarRing.position.set(0.585, 0, 0)
    headGroup.add(rightEarRing)

    // Antenna
    const antennaGroup = new THREE.Group()
    antennaGroup.position.set(0, 0.44, -0.04)
    antennaGroup.rotation.x = -0.15
    headGroup.add(antennaGroup)

    const stemMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.028, 0.24, 12),
      trimMat,
    )
    stemMesh.position.y = 0.11
    antennaGroup.add(stemMesh)

    const bulbMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.062, 16, 16),
      accentMat,
    )
    bulbMesh.position.y = 0.25
    antennaGroup.add(bulbMesh)

    // Articulated Arms
    const createArm = (side: -1 | 1) => {
      const group = new THREE.Group()
      group.position.set(side * 0.56, 0.05, 0)

      const shoulder = new THREE.Mesh(
        new THREE.SphereGeometry(0.088, 16, 16),
        trimMat,
      )
      group.add(shoulder)

      const limb = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.088, 0.3, 12, 18),
        bodyMat,
      )
      limb.position.y = -0.22
      group.add(limb)

      const hand = new THREE.Mesh(
        new THREE.SphereGeometry(0.105, 16, 16),
        trimMat,
      )
      hand.scale.set(0.95, 1.1, 0.85)
      hand.position.y = -0.42
      group.add(hand)

      return group
    }

    const leftArmGroup = createArm(-1)
    const rightArmGroup = createArm(1)
    robot.add(leftArmGroup)
    robot.add(rightArmGroup)

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', handleResize)

    const clock = new THREE.Clock()
    const currentPos = new THREE.Vector3(2.5, 0, 0)
    let currentScale = 1
    let currentYaw = -0.25
    let blinkTimer = 0
    let rafId = 0
    const projVec = new THREE.Vector3()

    const animate = () => {
      rafId = window.requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.getElapsedTime()
      const {
        activeSection: sec,
        isDesktop: desktop,
        hidden: isHidden,
        isCenterStage: centerStage,
        boringMode: isBoring,
        mood: currentMood,
        isStreaming: speaking,
        mouseX,
        mouseY,
      } = stateRef.current

      if (isHidden) {
        renderer.clear()
        return
      }

      const wp = getWaypoint(sec, desktop, centerStage, isBoring)

      const vFov = THREE.MathUtils.degToRad(camera.fov)
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z
      const visibleWidth = visibleHeight * camera.aspect

      const targetX = (wp.xNorm - 0.5) * visibleWidth
      const targetY = (0.5 - wp.yNorm) * visibleHeight

      const smooth = 1 - Math.exp(-5.5 * dt)
      const prevX = currentPos.x
      currentPos.x = THREE.MathUtils.lerp(currentPos.x, targetX, smooth)
      currentPos.y = THREE.MathUtils.lerp(currentPos.y, targetY, smooth)
      currentScale = THREE.MathUtils.lerp(currentScale, wp.scale, smooth)
      currentYaw = THREE.MathUtils.lerp(currentYaw, wp.yaw, smooth)

      stateRef.current.hopImpulse = Math.max(
        0,
        stateRef.current.hopImpulse - dt * 2.4,
      )
      const hopOffset =
        Math.sin(stateRef.current.hopImpulse * Math.PI) * 0.22

      const vx = currentPos.x - prevX
      const speed = Math.abs(vx)
      const hoverAmp = isBoring ? 0.04 : 0.11
      const hoverY = Math.sin(elapsed * 2.2) * hoverAmp + hopOffset

      robot.position.set(currentPos.x, currentPos.y + hoverY, 0)
      robot.scale.setScalar(currentScale)
      robot.rotation.y = currentYaw + (isBoring ? 0 : mouseX * 0.14)
      robot.rotation.z = THREE.MathUtils.clamp(-vx * 0.9, -0.24, 0.24)

      // Head cursor look-at (tilted down & unimpressed when grumpy)
      const targetHeadYaw = isBoring ? 0.15 : mouseX * 0.36
      const targetHeadPitch = isBoring ? 0.18 : -mouseY * 0.22
      headGroup.rotation.y = THREE.MathUtils.lerp(
        headGroup.rotation.y,
        targetHeadYaw,
        0.1,
      )
      headGroup.rotation.x = THREE.MathUtils.lerp(
        headGroup.rotation.x,
        targetHeadPitch,
        0.1,
      )

      // Facial expressions: eyes, eyebrows & mouth
      blinkTimer += dt
      const isBlinking = blinkTimer > 3.6 && blinkTimer < 3.74
      if (blinkTimer >= 3.74) blinkTimer = 0

      let targetEyeScaleY = 1
      let targetLeftBrowRot = Math.PI / 2
      let targetRightBrowRot = Math.PI / 2
      let targetBrowY = 0.125
      let targetMouthRot = Math.PI
      let targetMouthY = -0.095
      let targetMouthScaleY = 1

      if (currentMood === 'grumpy') {
        targetEyeScaleY = 0.42
        targetLeftBrowRot = Math.PI / 2 - 0.34
        targetRightBrowRot = Math.PI / 2 + 0.34
        targetBrowY = 0.09
        targetMouthRot = 0 // Frown!
        targetMouthY = -0.155
        targetMouthScaleY = 0.85
      } else if (currentMood === 'excited') {
        targetEyeScaleY = 1.15
        targetLeftBrowRot = Math.PI / 2 + 0.18
        targetRightBrowRot = Math.PI / 2 - 0.18
        targetBrowY = 0.155
        targetMouthScaleY = 1.25
      } else if (currentMood === 'happy') {
        targetEyeScaleY = 1.05
        targetLeftBrowRot = Math.PI / 2 + 0.1
        targetRightBrowRot = Math.PI / 2 - 0.1
        targetBrowY = 0.14
      }

      if (isBlinking) {
        targetEyeScaleY = 0.1
      }

      // Subtle talking animation on mouth while streaming text
      if (speaking && !isBoring) {
        targetMouthScaleY += Math.abs(Math.sin(elapsed * 16)) * 0.55
      }

      leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, targetEyeScaleY, 0.3)
      rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, targetEyeScaleY, 0.3)

      leftBrow.rotation.z = THREE.MathUtils.lerp(leftBrow.rotation.z, targetLeftBrowRot, 0.16)
      rightBrow.rotation.z = THREE.MathUtils.lerp(rightBrow.rotation.z, targetRightBrowRot, 0.16)
      leftBrow.position.y = THREE.MathUtils.lerp(leftBrow.position.y, targetBrowY, 0.16)
      rightBrow.position.y = THREE.MathUtils.lerp(rightBrow.position.y, targetBrowY, 0.16)

      mouthMesh.rotation.z = THREE.MathUtils.lerp(mouthMesh.rotation.z, targetMouthRot, 0.18)
      mouthMesh.position.y = THREE.MathUtils.lerp(mouthMesh.position.y, targetMouthY, 0.18)
      mouthMesh.scale.y = THREE.MathUtils.lerp(mouthMesh.scale.y, targetMouthScaleY, 0.25)

      // Thruster rings & exhaust
      const ringSpeed = isBoring ? 0.5 : 2.0
      innerRing.rotation.z += dt * ringSpeed
      outerRing.rotation.z -= dt * (ringSpeed * 0.65)
      outerRing.rotation.y = Math.sin(elapsed * 1.4) * 0.22
      const ringPulse = 1 + Math.sin(elapsed * 3.5) * 0.05
      innerRing.scale.set(ringPulse, ringPulse, 1)

      const exhaustScale = isBoring
        ? 0.4
        : 0.8 + Math.min(speed * 14, 1.4) + Math.sin(elapsed * 18) * 0.12
      leftExhaust.scale.set(1, exhaustScale, 1)
      rightExhaust.scale.set(1, exhaustScale, 1)

      const earPulse =
        1 +
        stateRef.current.hopImpulse * 0.28 +
        (speaking ? Math.abs(Math.sin(elapsed * 10)) * 0.08 : 0)
      leftEarRing.scale.setScalar(earPulse)
      rightEarRing.scale.setScalar(earPulse)

      // Arms: wave in Hero / Contact / Finale / Center-Stage, drooped when grumpy
      const shouldWave =
        !isBoring &&
        (centerStage || sec === 'hero' || sec === 'contact' || sec === 'finale')
      if (isBoring) {
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, -0.18, 0.1)
        leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, 0.18, 0.1)
      } else if (shouldWave) {
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(
          rightArmGroup.rotation.z,
          2.35 + Math.sin(elapsed * 6.5) * 0.28,
          0.12,
        )
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(rightArmGroup.rotation.x, -0.25, 0.1)
        leftArmGroup.rotation.z = -0.18 - Math.sin(elapsed * 2.2) * 0.06
      } else {
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(
          rightArmGroup.rotation.z,
          0.18 + Math.sin(elapsed * 2.2) * 0.06,
          0.1,
        )
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(
          rightArmGroup.rotation.x,
          -Math.min(speed * 4, 0.35),
          0.1,
        )
        leftArmGroup.rotation.z = -0.18 - Math.sin(elapsed * 2.2) * 0.06
      }
      leftArmGroup.rotation.x = -Math.min(speed * 4, 0.35)

      renderer.render(scene, camera)

      // Position floating speech bubble
      const bubble = bubbleRef.current
      if (bubble) {
        projVec.set(
          currentPos.x,
          currentPos.y + hoverY + 0.65 * currentScale,
          0,
        )
        projVec.project(camera)

        const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth
        const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight
        const bw = bubble.offsetWidth || 300
        const bh = bubble.offsetHeight || 120

        const isFinale = !isBoring && sec === 'finale'
        const placeLeft = sx > window.innerWidth * 0.55
        const rawX =
          centerStage || isFinale
            ? sx - bw / 2
            : placeLeft
              ? sx - bw - 78 * currentScale
              : sx + 78 * currentScale
        const rawY =
          centerStage || isFinale
            ? sy + 122 * currentScale
            : sy - bh * 0.35

        const clampedX = Math.min(
          Math.max(rawX, 14),
          window.innerWidth - bw - 14,
        )
        const clampedY = Math.min(
          Math.max(rawY, 72),
          window.innerHeight - bh - 14,
        )

        bubble.style.transform = `translate3d(${Math.round(clampedX)}px, ${Math.round(clampedY)}px, 0)`
      }
    }

    animate()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      themeObserver.disconnect()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (hidden && !boringMode) {
    return (
      <button
        type="button"
        onClick={() => setHidden(false)}
        className="robo-minimized-pill no-print"
      >
        <Sparkles size={13} />
        <span>Summon Toothless</span>
      </button>
    )
  }

  return (
    <>
      <div
        ref={mountRef}
        className="robo-canvas-wrap no-print"
        aria-hidden="true"
      />

      <div
        ref={bubbleRef}
        className="robo-bubble no-print"
        style={{ top: 0, left: 0 }}
        role="status"
        aria-live="polite"
      >
        <div className="robo-bubble-header">
          <span className="robo-bubble-label">{narration.label}</span>
          {!boringMode && (
            <button
              type="button"
              className="robo-bubble-toggle"
              aria-label="Hide Toothless"
              onClick={() => setHidden(true)}
            >
              <X size={13} />
            </button>
          )}
        </div>

        <p className="robo-bubble-text">
          {streamedText}
          {isStreaming && <span className="robo-stream-cursor" aria-hidden="true" />}
        </p>

        {boringMode && onReturnToInteresting && (
          <button
            type="button"
            className="robo-bubble-cta"
            onClick={onReturnToInteresting}
          >
            Okay, show the interesting one <ArrowUpRight size={12} />
          </button>
        )}

        {!boringMode && !isDesktop && activeSection === 'hero' && (
          <span
            className="ed-micro"
            style={{
              display: 'block',
              marginTop: 6,
              fontSize: 9,
              color: 'var(--robo-bubble-muted)',
            }}
          >
            SCROLL TO EXPLORE WITH ME
          </span>
        )}
      </div>
    </>
  )
}
