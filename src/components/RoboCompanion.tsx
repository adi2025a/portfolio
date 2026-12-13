import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Sparkles, X } from 'lucide-react'
import { projects, toothlessLines } from '../data'
import type { FinaleGameStatus } from './FinaleSection'

export type RoboMood =
  | 'happy'
  | 'curious'
  | 'proud'
  | 'focused'
  | 'amused'
  | 'surprised'
  | 'sleepy'
  | 'grumpy'

interface RoboCompanionProps {
  activeSection: string
  activeProjectIndex: number
  boringMode?: boolean
  shocked?: boolean
  peekingProject?: string | null
  finaleGameStatus?: FinaleGameStatus
  onReturnToInteresting?: () => void
}

interface Waypoint {
  xNorm: number
  yNorm: number
  scale: number
  yaw: number
}

function getWaypoint(
  activeSection: string,
  activeProjectIndex: number,
  isDesktop: boolean,
  isCenterStage: boolean,
  boringMode: boolean,
  isPeeking: boolean,
): Waypoint {
  if (isPeeking) {
    // Tuck torso behind the left edge of the 680px ProjectDrawer so his body
    // stays hidden while his tilted face peeks out clearly toward the viewer.
    const drawerWidth = Math.min(680, window.innerWidth)
    const edgeNorm = Math.max((window.innerWidth - drawerWidth) / window.innerWidth, 0.1)
    return {
      xNorm: Math.max(edgeNorm - 0.008, 0.08),
      yNorm: 0.34,
      scale: 0.88,
      yaw: -0.22,
    }
  }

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
      xNorm: isDesktop ? 0.77 : 0.78,
      yNorm: isDesktop ? 0.48 : 0.22,
      scale: isDesktop ? 1.08 : 0.6,
      yaw: -0.32,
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
    return { xNorm: 0.71, yNorm: 0.46, scale: 1.12, yaw: -0.26 }
  }
  if (activeSection === 'works') {
    const spots: Waypoint[] = [
      { xNorm: 0.85, yNorm: 0.78, scale: 0.74, yaw: -0.32 },
      { xNorm: 0.81, yNorm: 0.75, scale: 0.74, yaw: -0.26 },
      { xNorm: 0.85, yNorm: 0.78, scale: 0.74, yaw: -0.32 },
      { xNorm: 0.82, yNorm: 0.75, scale: 0.74, yaw: -0.26 },
    ]
    return spots[activeProjectIndex % spots.length]
  }
  if (activeSection === 'hackathons') {
    return { xNorm: 0.85, yNorm: 0.44, scale: 0.74, yaw: -0.32 }
  }
  if (activeSection === 'stack') {
    return { xNorm: 0.85, yNorm: 0.56, scale: 0.74, yaw: -0.28 }
  }
  if (activeSection === 'contact') {
    return { xNorm: 0.79, yNorm: 0.64, scale: 0.9, yaw: -0.3 }
  }
  return { xNorm: 0.84, yNorm: 0.72, scale: 0.74, yaw: -0.32 }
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
  shocked = false,
  peekingProject = null,
  finaleGameStatus = 'idle',
  onReturnToInteresting,
}) => {
  const mountRef = useRef<HTMLDivElement>(null)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const hitTargetRef = useRef<HTMLButtonElement>(null)
  const [hidden, setHidden] = useState(false)
  const [isDesktop, setIsDesktop] = useState(true)
  const [welcomeBack, setWelcomeBack] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isSleepy, setIsSleepy] = useState(false)
  const [interactionQuip, setInteractionQuip] = useState<string | null>(null)
  const [interactionMood, setInteractionMood] = useState<RoboMood | null>(null)
  const quipIndexRef = useRef(0)
  const quipTimerRef = useRef<number>(0)
  const prevBoringRef = useRef(boringMode)
  const shouldReduceMotion = useReducedMotion() ?? false

  const isPeeking = !boringMode && Boolean(peekingProject) && window.innerWidth >= 780

  const stateRef = useRef({
    activeSection,
    activeProjectIndex,
    isDesktop: true,
    hidden: false,
    isCenterStage: false,
    boringMode: false,
    isPeeking: false,
    mood: 'happy' as RoboMood,
    isStreaming: false,
    mouseX: 0,
    mouseY: 0,
    hopImpulse: 0,
    spinImpulse: 0,
  })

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

  // Idle standby detector (20s without mousemove or scroll -> sleepy)
  useEffect(() => {
    if (boringMode || hidden) return

    let idleTimer = 0
    const resetIdle = () => {
      setIsSleepy((was) => {
        if (was) {
          stateRef.current.hopImpulse = 0.85
        }
        return false
      })
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        setIsSleepy(true)
      }, 20000)
    }

    resetIdle()
    window.addEventListener('mousemove', resetIdle, { passive: true })
    window.addEventListener('scroll', resetIdle, { passive: true })

    return () => {
      window.clearTimeout(idleTimer)
      window.removeEventListener('mousemove', resetIdle)
      window.removeEventListener('scroll', resetIdle)
    }
  }, [boringMode, hidden])

  const handleToothlessClick = () => {
    if (boringMode) return
    setIsSleepy(false)
    const quips = toothlessLines.interactions
    const nextQuip = quips[quipIndexRef.current % quips.length]
    quipIndexRef.current += 1

    setInteractionQuip(nextQuip)
    setInteractionMood(quipIndexRef.current % 2 === 0 ? 'surprised' : 'amused')
    stateRef.current.spinImpulse = Math.PI * 2
    stateRef.current.hopImpulse = 1

    window.clearTimeout(quipTimerRef.current)
    quipTimerRef.current = window.setTimeout(() => {
      setInteractionQuip(null)
      setInteractionMood(null)
    }, 4200)
  }

  const finaleNarration =
    activeSection === 'finale'
      ? finaleGameStatus === 'playing'
        ? { label: 'DUEL IN PROGRESS', text: "Focus! Block the prompt injections—don't let any slip past!" }
        : finaleGameStatus === 'won'
          ? { label: 'FAIR PLAY', text: 'Whoa, you actually beat my firewall! Secret unlocked—check the terminal.' }
          : finaleGameStatus === 'lost'
            ? { label: 'TOOTHLESS WINS', text: 'Haha, too slow! My RAG firewall caught more than that. Try again?' }
            : null
      : null

  const currentProject = projects[activeProjectIndex] ?? projects[0]
  const narration = boringMode
    ? toothlessLines.boring
    : isPeeking && peekingProject
      ? {
          label: toothlessLines.peek.label,
          text: `Psst… sneaking a peek at ${peekingProject}! Pretty clean architecture, right?`,
        }
      : finaleNarration
        ? finaleNarration
        : shocked
          ? toothlessLines.shocked
          : interactionQuip
            ? { label: 'TOOTHLESS', text: interactionQuip }
            : isSleepy
              ? toothlessLines.sleepy
              : welcomeBack
                ? toothlessLines.welcomeBack
                : activeSection === 'works'
                  ? {
                      label: `PROJECT ${String(activeProjectIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`,
                      text:
                        toothlessLines.projects[currentProject.id] ??
                        `${currentProject.title} — ${currentProject.description}`,
                    }
                  : toothlessLines.sections[activeSection] ?? toothlessLines.sections.hero

  const mood: RoboMood = boringMode
    ? 'grumpy'
    : isPeeking
      ? 'curious'
      : activeSection === 'finale' && finaleGameStatus === 'won'
        ? 'surprised'
        : activeSection === 'finale' && finaleGameStatus === 'lost'
          ? 'amused'
          : activeSection === 'finale' && finaleGameStatus === 'playing'
            ? 'focused'
            : shocked
              ? 'surprised'
              : interactionMood
                ? interactionMood
                : isSleepy
                  ? 'sleepy'
                  : isHovered
                    ? 'curious'
                    : welcomeBack || activeSection === 'finale' || activeSection === 'hackathons'
                      ? 'proud'
                      : activeSection === 'works'
                        ? 'curious'
                        : activeSection === 'stack' || activeSection === 'experience'
                          ? 'focused'
                          : 'happy'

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
    stateRef.current.isPeeking = isPeeking
    stateRef.current.mood = mood
    stateRef.current.isStreaming = isStreaming
  }, [activeSection, activeProjectIndex, hidden, isCenterStage, boringMode, isPeeking, mood, isStreaming])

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
    const glintMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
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

    // Sleek Night-Fury-inspired Articulated Ear-Fins
    const createEarFin = (side: -1 | 1) => {
      const finGroup = new THREE.Group()
      finGroup.position.set(side * 0.36, 0.32, -0.06)

      const finMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.085, 0.32, 4),
        trimMat,
      )
      finMesh.scale.set(0.55, 1, 1.15)
      finMesh.position.set(side * 0.06, 0.12, 0)
      finMesh.rotation.z = -side * 0.42
      finMesh.rotation.x = -0.22
      finGroup.add(finMesh)

      const finTip = new THREE.Mesh(
        new THREE.SphereGeometry(0.026, 10, 10),
        accentMat,
      )
      finTip.position.set(side * 0.12, 0.25, -0.03)
      finGroup.add(finTip)

      return finGroup
    }

    const leftFin = createEarFin(-1)
    const rightFin = createEarFin(1)
    headGroup.add(leftFin)
    headGroup.add(rightFin)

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

    // Eyes + Sharp Specular Catchlights
    const eyeGeo = new THREE.CapsuleGeometry(0.052, 0.068, 10, 16)
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat)
    leftEye.position.set(-0.155, 0.01, 0.475)
    headGroup.add(leftEye)

    const rightEye = new THREE.Mesh(eyeGeo, eyeMat)
    rightEye.position.set(0.155, 0.01, 0.475)
    headGroup.add(rightEye)

    const glintGeo = new THREE.SphereGeometry(0.016, 8, 8)
    const leftGlint = new THREE.Mesh(glintGeo, glintMat)
    leftGlint.position.set(-0.135, 0.045, 0.525)
    headGroup.add(leftGlint)

    const rightGlint = new THREE.Mesh(glintGeo, glintMat)
    rightGlint.position.set(0.175, 0.045, 0.525)
    headGroup.add(rightGlint)

    // Expressive Eyebrows
    const browGeo = new THREE.CapsuleGeometry(0.018, 0.095, 6, 10)
    const leftBrow = new THREE.Mesh(browGeo, accentMat)
    leftBrow.rotation.z = Math.PI / 2
    leftBrow.position.set(-0.155, 0.125, 0.465)
    headGroup.add(leftBrow)

    const rightBrow = new THREE.Mesh(browGeo, accentMat)
    rightBrow.rotation.z = Math.PI / 2
    rightBrow.position.set(0.155, 0.125, 0.465)
    headGroup.add(rightBrow)

    // Expressive Mouth Arc
    const mouthMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.075, 0.016, 10, 24, Math.PI),
      accentMat,
    )
    mouthMesh.position.set(0, -0.095, 0.475)
    mouthMesh.rotation.z = Math.PI
    headGroup.add(mouthMesh)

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
        activeProjectIndex: projIdx,
        isDesktop: desktop,
        hidden: isHidden,
        isCenterStage: centerStage,
        boringMode: isBoring,
        isPeeking: peekingNow,
        mood: currentMood,
        isStreaming: speaking,
        mouseX,
        mouseY,
      } = stateRef.current

      if (isHidden) {
        renderer.clear()
        return
      }

      const wp = getWaypoint(sec, projIdx, desktop, centerStage, isBoring, peekingNow)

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
        Math.sin(stateRef.current.hopImpulse * Math.PI) * 0.24

      // Spin impulse on click
      stateRef.current.spinImpulse = THREE.MathUtils.lerp(
        stateRef.current.spinImpulse,
        0,
        1 - Math.exp(-6.5 * dt),
      )

      const vx = currentPos.x - prevX
      const speed = Math.abs(vx)
      const hoverAmp = isBoring ? 0.04 : currentMood === 'sleepy' ? 0.05 : 0.11
      const driftX = isBoring || currentMood === 'sleepy' ? 0 : Math.sin(elapsed * 0.95) * 0.07
      const hoverY = Math.sin(elapsed * (currentMood === 'sleepy' ? 1.1 : 2.2)) * hoverAmp + hopOffset

      robot.position.set(currentPos.x + driftX, currentPos.y + hoverY, 0)
      robot.scale.setScalar(currentScale)
      robot.rotation.y = currentYaw + (isBoring ? 0 : mouseX * 0.14) + stateRef.current.spinImpulse
      const targetBodyTilt = peekingNow
        ? 0.38
        : THREE.MathUtils.clamp(-vx * 0.9, -0.24, 0.24)
      robot.rotation.z = THREE.MathUtils.lerp(robot.rotation.z, targetBodyTilt, 0.12)

      // Head cursor look-at & curious/peeking tilt
      const targetHeadYaw = isBoring
        ? 0.15
        : currentMood === 'sleepy'
          ? 0.05
          : peekingNow
            ? -0.22 + mouseX * 0.18
            : mouseX * 0.36
      const targetHeadPitch = isBoring ? 0.18 : currentMood === 'sleepy' ? 0.26 : -mouseY * 0.22
      const targetHeadRoll = peekingNow ? 0.14 : currentMood === 'curious' ? 0.16 : 0

      headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, targetHeadYaw, 0.1)
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, targetHeadPitch, 0.1)
      headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, targetHeadRoll, 0.1)

      // 8-Mood Facial Expression & Ear-Fin Choreography
      blinkTimer += dt
      const isBlinking = blinkTimer > 3.6 && blinkTimer < 3.74
      if (blinkTimer >= 3.74) blinkTimer = 0

      let targetLeftEyeY: number
      let targetRightEyeY: number
      let targetLeftBrowRot: number
      let targetRightBrowRot: number
      let targetBrowY: number
      let targetMouthRot = Math.PI
      let targetMouthY = -0.095
      let targetMouthScaleX = 1
      let targetMouthScaleY = 1
      let targetFinTilt: number // 0 = alert, >0 = perked, <0 = drooped

      switch (currentMood) {
        case 'grumpy':
          targetLeftEyeY = 0.42
          targetRightEyeY = 0.42
          targetLeftBrowRot = Math.PI / 2 - 0.34
          targetRightBrowRot = Math.PI / 2 + 0.34
          targetBrowY = 0.09
          targetMouthRot = 0
          targetMouthY = -0.155
          targetMouthScaleY = 0.85
          targetFinTilt = -0.38
          break
        case 'sleepy':
          targetLeftEyeY = 0.22
          targetRightEyeY = 0.22
          targetLeftBrowRot = Math.PI / 2 - 0.1
          targetRightBrowRot = Math.PI / 2 + 0.1
          targetBrowY = 0.095
          targetMouthScaleX = 0.45
          targetMouthScaleY = 0.45
          targetFinTilt = -0.45
          break
        case 'curious':
          targetLeftEyeY = 1.08
          targetRightEyeY = 0.94
          targetLeftBrowRot = Math.PI / 2 + 0.22
          targetRightBrowRot = Math.PI / 2 - 0.04
          targetBrowY = 0.145
          targetMouthScaleX = 0.55
          targetMouthScaleY = 0.7
          targetFinTilt = 0.28
          break
        case 'proud':
          targetLeftEyeY = 1.15
          targetRightEyeY = 1.15
          targetLeftBrowRot = Math.PI / 2 + 0.2
          targetRightBrowRot = Math.PI / 2 - 0.2
          targetBrowY = 0.155
          targetMouthScaleY = 1.25
          targetFinTilt = 0.34
          break
        case 'amused':
          // Confident wink!
          targetLeftEyeY = 1.1
          targetRightEyeY = 0.16
          targetLeftBrowRot = Math.PI / 2 + 0.18
          targetRightBrowRot = Math.PI / 2 - 0.12
          targetBrowY = 0.145
          targetMouthScaleX = 1.15
          targetMouthScaleY = 1.2
          targetFinTilt = 0.26
          break
        case 'surprised':
          targetLeftEyeY = 1.32
          targetRightEyeY = 1.32
          targetLeftBrowRot = Math.PI / 2 + 0.28
          targetRightBrowRot = Math.PI / 2 - 0.28
          targetBrowY = 0.17
          targetMouthScaleX = 0.45
          targetMouthScaleY = 1.35
          targetFinTilt = 0.42
          break
        case 'focused':
          targetLeftEyeY = 0.82
          targetRightEyeY = 0.82
          targetLeftBrowRot = Math.PI / 2 - 0.06
          targetRightBrowRot = Math.PI / 2 + 0.06
          targetBrowY = 0.115
          targetMouthScaleX = 0.75
          targetMouthScaleY = 0.65
          targetFinTilt = 0.08
          break
        case 'happy':
        default:
          targetLeftEyeY = 1.05
          targetRightEyeY = 1.05
          targetLeftBrowRot = Math.PI / 2 + 0.1
          targetRightBrowRot = Math.PI / 2 - 0.1
          targetBrowY = 0.14
          targetFinTilt = 0.15
          break
      }

      if (isBlinking && currentMood !== 'sleepy' && currentMood !== 'amused' && currentMood !== 'surprised') {
        targetLeftEyeY = 0.1
        targetRightEyeY = 0.1
      }

      if (speaking && !isBoring && currentMood !== 'sleepy') {
        targetMouthScaleY += Math.abs(Math.sin(elapsed * 16)) * 0.55
      }

      leftEye.scale.y = THREE.MathUtils.lerp(leftEye.scale.y, targetLeftEyeY, 0.3)
      rightEye.scale.y = THREE.MathUtils.lerp(rightEye.scale.y, targetRightEyeY, 0.3)
      leftGlint.visible = leftEye.scale.y > 0.35
      rightGlint.visible = rightEye.scale.y > 0.35

      leftBrow.rotation.z = THREE.MathUtils.lerp(leftBrow.rotation.z, targetLeftBrowRot, 0.16)
      rightBrow.rotation.z = THREE.MathUtils.lerp(rightBrow.rotation.z, targetRightBrowRot, 0.16)
      leftBrow.position.y = THREE.MathUtils.lerp(leftBrow.position.y, targetBrowY, 0.16)
      rightBrow.position.y = THREE.MathUtils.lerp(rightBrow.position.y, targetBrowY, 0.16)

      mouthMesh.rotation.z = THREE.MathUtils.lerp(mouthMesh.rotation.z, targetMouthRot, 0.18)
      mouthMesh.position.y = THREE.MathUtils.lerp(mouthMesh.position.y, targetMouthY, 0.18)
      mouthMesh.scale.x = THREE.MathUtils.lerp(mouthMesh.scale.x, targetMouthScaleX, 0.2)
      mouthMesh.scale.y = THREE.MathUtils.lerp(mouthMesh.scale.y, targetMouthScaleY, 0.25)

      // Ear-fins articulate smoothly
      leftFin.rotation.z = THREE.MathUtils.lerp(leftFin.rotation.z, targetFinTilt, 0.14)
      rightFin.rotation.z = THREE.MathUtils.lerp(rightFin.rotation.z, -targetFinTilt, 0.14)

      // Thruster rings & exhaust
      const ringSpeed = isBoring || currentMood === 'sleepy' ? 0.5 : 2.0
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

      // Arms
      const shouldWave =
        !isBoring &&
        !peekingNow &&
        currentMood !== 'sleepy' &&
        (centerStage || sec === 'hero' || sec === 'contact' || sec === 'finale')
      if (peekingNow) {
        // Left hand reaches onto the sidebar edge as if gripping/touching it
        leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, 0.95, 0.14)
        leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, -0.75, 0.14)
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, -0.42, 0.14)
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(rightArmGroup.rotation.x, -0.5, 0.14)
      } else if (isBoring || currentMood === 'sleepy') {
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, -0.18, 0.1)
        leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, 0.18, 0.1)
        leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, 0, 0.1)
      } else if (currentMood === 'surprised') {
        // Both arms raised in alarm!
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, 2.55, 0.22)
        leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, -2.55, 0.22)
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(rightArmGroup.rotation.x, -0.35, 0.2)
        leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, -0.35, 0.2)
      } else if (shouldWave) {
        rightArmGroup.rotation.z = THREE.MathUtils.lerp(
          rightArmGroup.rotation.z,
          2.35 + Math.sin(elapsed * 6.5) * 0.28,
          0.12,
        )
        rightArmGroup.rotation.x = THREE.MathUtils.lerp(rightArmGroup.rotation.x, -0.25, 0.1)
        leftArmGroup.rotation.z = -0.18 - Math.sin(elapsed * 2.2) * 0.06
        leftArmGroup.rotation.x = -Math.min(speed * 4, 0.35)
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
        leftArmGroup.rotation.x = -Math.min(speed * 4, 0.35)
      }

      renderer.render(scene, camera)

      // Project 3D position for speech bubble & clickable hit-target
      projVec.set(currentPos.x + driftX, currentPos.y + hoverY + 0.1 * currentScale, 0)
      projVec.project(camera)

      const centerSx = (projVec.x * 0.5 + 0.5) * window.innerWidth
      const centerSy = (-projVec.y * 0.5 + 0.5) * window.innerHeight

      const hitEl = hitTargetRef.current
      if (hitEl) {
        const hitSize = Math.round(136 * currentScale)
        hitEl.style.width = `${hitSize}px`
        hitEl.style.height = `${Math.round(hitSize * 1.35)}px`
        hitEl.style.transform = `translate3d(${Math.round(centerSx - hitSize / 2)}px, ${Math.round(centerSy - hitSize * 0.68)}px, 0)`
      }

      const bubble = bubbleRef.current
      if (bubble) {
        projVec.set(
          currentPos.x + driftX,
          currentPos.y + hoverY + 0.65 * currentScale,
          0,
        )
        projVec.project(camera)

        const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth
        const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight
        const bw = bubble.offsetWidth || 300
        const bh = bubble.offsetHeight || 120

        const placeLeft = peekingNow || sx > window.innerWidth * 0.55
        const rawX = centerStage
          ? sx - bw / 2
          : placeLeft
            ? sx - bw - (peekingNow ? 112 : 78) * currentScale
            : sx + 78 * currentScale
        const rawY = centerStage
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
      window.clearTimeout(quipTimerRef.current)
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
        className={`robo-canvas-wrap no-print ${isPeeking ? 'is-peeking' : ''}`}
        aria-hidden="true"
      />

      {!boringMode && !isPeeking && (
        <button
          ref={hitTargetRef}
          type="button"
          className="robo-hit-target no-print"
          aria-label="Interact with Toothless"
          onClick={handleToothlessClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        />
      )}

      <div
        ref={bubbleRef}
        className={`robo-bubble no-print ${isPeeking ? 'is-peeking' : ''}`}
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
