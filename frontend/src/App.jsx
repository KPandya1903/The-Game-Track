import { useState, useCallback, useEffect } from 'react'
import { Leva } from 'leva'
import Scene from './Scene'
import LandingPage from './components/ui/LandingPage'
import CharacterSelect from './components/ui/CharacterSelect'
import VoiceOverlay from './components/ui/VoiceOverlay'
import DuelPrompt from './components/ui/DuelPrompt'
import DuelHUD from './components/ui/DuelHUD'
import { playerState } from './lib/npcStore'
import { startListening, stopListening, stopSpeaking, hasVoiceInput } from './lib/speak'

export default function App() {
  const [screen, setScreen] = useState('landing')
  const [playerName, setPlayerName] = useState('')
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  const [nearbyGroup, setNearbyGroup] = useState(null)
  const [nearbyNPC, setNearbyNPC] = useState(null)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState(null)
  const [duelOpponent, setDuelOpponent] = useState(null)

  const handleLandingContinue = useCallback((name) => {
    setPlayerName(name)
    setScreen('select')
  }, [])

  const handleCharacterSelect = useCallback((characterKey) => {
    setSelectedCharacter(characterKey)
    setScreen('game')
  }, [])

  const handleBackToLanding = useCallback(() => {
    setScreen('landing')
  }, [])

  const handleNearbyGroupChange = useCallback((groupId) => {
    setNearbyGroup(groupId)
    playerState.nearGroup = groupId
    if (!groupId) {
      playerState.lastTranscript = null
      stopSpeaking()
      stopListening()
    }
  }, [])

  const handleNearbyNPCChange = useCallback((npcKey) => {
    setNearbyNPC(npcKey)
  }, [])

  const handleExitDuel = useCallback(() => {
    setDuelOpponent(null)
    setScreen('game')
  }, [])

  // V key handler for voice input
  useEffect(() => {
    if (screen !== 'game') return

    const onKey = async (e) => {
      if (e.code !== 'KeyV') return
      if (!nearbyGroup || !hasVoiceInput || isListening) return

      e.preventDefault()
      setIsListening(true)
      playerState.isListening = true
      stopSpeaking()

      try {
        const text = await startListening()
        setIsListening(false)
        playerState.isListening = false
        if (text) {
          setTranscript(text)
          playerState.lastTranscript = text
          setTimeout(() => setTranscript(null), 3000)
        }
      } catch (err) {
        console.warn('Voice error:', err.message)
        setIsListening(false)
        playerState.isListening = false
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screen, nearbyGroup, isListening])

  // F key handler for duel initiation
  useEffect(() => {
    if (screen !== 'game') return

    const onKey = (e) => {
      if (e.code === 'KeyF' && nearbyNPC) {
        e.preventDefault()
        setDuelOpponent(nearbyNPC)
        setScreen('duel')
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screen, nearbyNPC])

  // ESC key handler to exit duel
  useEffect(() => {
    if (screen !== 'duel') return

    const onKey = (e) => {
      if (e.code === 'Escape') {
        e.preventDefault()
        handleExitDuel()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [screen, handleExitDuel])

  if (screen === 'landing') {
    return <LandingPage onContinue={handleLandingContinue} />
  }

  if (screen === 'select') {
    return (
      <CharacterSelect
        playerName={playerName}
        onSelect={handleCharacterSelect}
        onBack={handleBackToLanding}
      />
    )
  }

  const mode = screen === 'duel' ? 'duel' : 'hall'

  return (
    <>
      <Leva collapsed />
      <Scene
        selectedCharacter={selectedCharacter}
        onNearbyGroupChange={handleNearbyGroupChange}
        onNearbyNPCChange={handleNearbyNPCChange}
        mode={mode}
        duelOpponent={duelOpponent}
      />

      {/* Hall overlays */}
      {screen === 'game' && (
        <>
          <VoiceOverlay
            nearbyGroup={nearbyGroup}
            isListening={isListening}
            transcript={transcript}
          />
          {nearbyNPC && !nearbyGroup && (
            <DuelPrompt npcKey={nearbyNPC} />
          )}
        </>
      )}

      {/* Duel overlay */}
      {screen === 'duel' && duelOpponent && (
        <DuelHUD opponent={duelOpponent} onExit={handleExitDuel} />
      )}
    </>
  )
}
