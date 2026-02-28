import { useRef, useEffect, useState, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import DuelArena from './components/duel/DuelArena'
import DuelLighting from './components/duel/DuelLighting'
import DuelEffects from './components/duel/DuelEffects'
import CrowdAudio from './components/duel/CrowdAudio'
import DuelNPC from './components/duel/DuelNPC'
import GameCharacter from './components/GameCharacter'
import { CHARACTER_CONFIGS } from './data/characterConfigs'

// Smoothly move camera to duel view position
function DuelCamera() {
  const { camera } = useThree()
  const target = useMemo(() => new THREE.Vector3(15, 8, 0), [])
  const lookAt = useMemo(() => new THREE.Vector3(0, 2, 0), [])

  useFrame(() => {
    camera.position.lerp(target, 0.05)
    camera.lookAt(lookAt)
  })

  return null
}

export default function DuelScene({ selectedCharacter, opponent }) {
  const playerHeight = CHARACTER_CONFIGS[selectedCharacter]?.height || 1.8

  return (
    <>
      <DuelCamera />
      <DuelLighting />
      <DuelArena />

      {/* Player character — right side, facing opponent */}
      <group position={[0, 0, 8]} rotation={[0, Math.PI, 0]}>
        <GameCharacter targetHeight={playerHeight} character={selectedCharacter} animState="idle" />
      </group>

      {/* Opponent — left side, facing player */}
      <DuelNPC character={opponent} position={[0, 0, -8]} facingAngle={0} />

      <CrowdAudio volume={0.3} />
      <DuelEffects />
    </>
  )
}
