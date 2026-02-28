import { GENERATED_CHARACTERS, GENERATED_NPC_PLACEMENTS } from './generatedCharacters'

// Manual overrides for specific characters (merged on top of generated defaults)
const OVERRIDES = {
  harry: {
    displayName: 'Harry Potter',
    modelPath: '/models/Harry_Potter/Idle.fbx',
    playerAnims: {
      idle: '/models/Harry_Potter/Idle.fbx',
      jump: '/models/Harry_Potter/Jumping (1).fbx',
    },
    height: 1.8,
    systemPrompt:
      'You are Harry Potter, the Boy Who Lived. Be humble, brave, and loyal to your friends. Mention Quidditch, Ron, Hermione, and your experiences at Hogwarts. Keep responses to 2-3 sentences.',
  },
  mutant: {
    height: 3.0,
    systemPrompt:
      'You are Mutant, a mysterious and powerful creature lurking in the halls of Hogwarts. Be intimidating but surprisingly philosophical. Keep responses to 2-3 sentences.',
  },
  the_boss: {
    height: 2.2,
    systemPrompt:
      'You are The Boss, a commanding figure in the halls of Hogwarts. Be authoritative, wise, and speak with gravitas. Keep responses to 2-3 sentences.',
  },
  vanguard: {
    height: 2.0,
    systemPrompt:
      'You are Vanguard, a dark and mysterious guardian of Hogwarts. Be cold, calculating, and speak in a menacing tone. Keep responses to 2-3 sentences.',
  },
  warrock: {
    systemPrompt:
      'You are Warrock, a fierce warrior wizard at Hogwarts. Be bold, competitive, and always ready for a duel. Keep responses to 2-3 sentences.',
  },
  erika_archer: {
    height: 1.7,
    systemPrompt:
      'You are Erika Archer, a skilled witch and talented archer from Hogwarts. Be confident, adventurous, and talk about your archery and magical combat skills. Keep responses to 2-3 sentences.',
  },
  pesant_girl: {
    height: 1.7,
    systemPrompt:
      'You are Pesant Girl, a humble student at Hogwarts from a modest background. Be kind, curious, and eager to learn magic. Keep responses to 2-3 sentences.',
  },
  remy: {
    systemPrompt:
      'You are Remy, a curious Hogwarts student exploring the castle. Be friendly, ask questions about magic, and share rumors you have heard around the school. Keep responses to 2-3 sentences.',
  },
}

// Deep merge: override fields take priority, but keep generated fields that aren't overridden
function deepMerge(base, override) {
  const result = { ...base }
  for (const [key, val] of Object.entries(override)) {
    if (val && typeof val === 'object' && !Array.isArray(val) && typeof result[key] === 'object') {
      result[key] = { ...result[key], ...val }
    } else {
      result[key] = val
    }
  }
  return result
}

// Build merged CHARACTER_CONFIGS
const merged = { ...GENERATED_CHARACTERS }

// Add Harry Potter (not in Charecters/ folder, special model path)
merged.harry = OVERRIDES.harry

// Apply overrides for generated characters
for (const [key, overrideData] of Object.entries(OVERRIDES)) {
  if (key === 'harry') continue // already handled
  if (merged[key]) {
    merged[key] = deepMerge(merged[key], overrideData)
  }
}

export const CHARACTER_CONFIGS = merged

// NPC_PLACEMENTS: generated + harry override
export const NPC_PLACEMENTS = {
  ...GENERATED_NPC_PLACEMENTS,
  harry: { position: [5.6, 0, 17.5], rotation: -0.3 },
}
