// ElevenLabs TTS + browser Speech Recognition

const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY
const ELEVENLABS_URL = 'https://api.elevenlabs.io/v1/text-to-speech'

// ElevenLabs pre-made voice IDs — each character gets a distinct voice
// These are free default voices available on every ElevenLabs account
const VOICE_MAP = {
  harry:   'pNInz6obpgDQGcFmaJgB',  // Adam — young male
  erika:   'EXAVITQu4vr4xnSDxMaL',  // Bella — young female
  mutant:  'VR6AewLTigWG4xSOukaG',  // Arnold — deep male
  peasant: 'MF3mGyEYCl7XYWbV9V6O',  // Emily — soft female
  remy:    'TxGEqnHWrfWFTfGW9XjX',  // Josh — casual male
  boss:    'ErXwobaYiN019PkySvjV',   // Antoni — authoritative male
  vanguard:'2EiwWnXFnvU5JabPnv8n',  // Clyde — deep mysterious
  warrock: 'onwK4e9ZLuTAKqWW03F9',  // Daniel — strong male
}

let currentAudio = null

export async function speak(text, characterKey) {
  // Stop any current playback
  stopSpeaking()

  const voiceId = VOICE_MAP[characterKey] || VOICE_MAP.harry

  // If no API key, fall back to browser TTS
  if (!ELEVENLABS_API_KEY) {
    return fallbackSpeak(text)
  }

  try {
    const res = await fetch(`${ELEVENLABS_URL}/${voiceId}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': ELEVENLABS_API_KEY,
      },
      body: JSON.stringify({
        text,
        model_id: 'eleven_multilingual_v2',
      }),
    })

    if (!res.ok) {
      console.warn('ElevenLabs error:', res.status)
      return fallbackSpeak(text)
    }

    const blob = await res.blob()
    const url = URL.createObjectURL(blob)
    const audio = new Audio(url)
    currentAudio = audio

    return new Promise(resolve => {
      audio.onended = () => {
        URL.revokeObjectURL(url)
        currentAudio = null
        resolve()
      }
      audio.onerror = () => {
        URL.revokeObjectURL(url)
        currentAudio = null
        resolve()
      }
      audio.play().catch(() => resolve())
    })
  } catch (err) {
    console.warn('ElevenLabs fetch error:', err.message)
    return fallbackSpeak(text)
  }
}

// Browser SpeechSynthesis fallback if ElevenLabs unavailable
function fallbackSpeak(text) {
  if (typeof speechSynthesis === 'undefined') return Promise.resolve()
  speechSynthesis.cancel()
  return new Promise(resolve => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.95
    utterance.onend = resolve
    utterance.onerror = resolve
    speechSynthesis.speak(utterance)
  })
}

export function stopSpeaking() {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.currentTime = 0
    currentAudio = null
  }
  if (typeof speechSynthesis !== 'undefined') {
    speechSynthesis.cancel()
  }
}

// --- Speech Recognition (voice input) ---

const SpeechRecognition =
  typeof window !== 'undefined'
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null

let recognizer = null

export function startListening() {
  if (!SpeechRecognition) {
    return Promise.reject(new Error('Speech recognition not supported'))
  }

  return new Promise((resolve, reject) => {
    recognizer = new SpeechRecognition()
    recognizer.lang = 'en-US'
    recognizer.interimResults = false
    recognizer.maxAlternatives = 1
    recognizer.continuous = false

    recognizer.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      resolve(transcript)
    }

    recognizer.onerror = (event) => {
      reject(new Error(event.error))
    }

    recognizer.onend = () => {
      recognizer = null
    }

    recognizer.start()
  })
}

export function stopListening() {
  if (recognizer) {
    recognizer.stop()
    recognizer = null
  }
}

export const hasVoiceInput = !!SpeechRecognition
