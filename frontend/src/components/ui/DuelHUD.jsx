import { CHARACTER_CONFIGS } from '../../data/characterConfigs'

export default function DuelHUD({ opponent, onExit }) {
  const config = CHARACTER_CONFIGS[opponent]
  const name = config?.displayName || opponent

  return (
    <div style={styles.container}>
      {/* Opponent name at top */}
      <div style={styles.topBar}>
        <div style={styles.vsLabel}>DUEL</div>
        <div style={styles.opponentName}>{name}</div>
      </div>

      {/* Health bars placeholder */}
      <div style={styles.healthBars}>
        <div style={styles.healthRow}>
          <span style={styles.healthLabel}>YOU</span>
          <div style={styles.healthBarBg}>
            <div style={{ ...styles.healthBarFill, width: '100%', background: '#44aa44' }} />
          </div>
        </div>
        <div style={styles.healthRow}>
          <span style={styles.healthLabel}>{name.toUpperCase()}</span>
          <div style={styles.healthBarBg}>
            <div style={{ ...styles.healthBarFill, width: '100%', background: '#cc4444' }} />
          </div>
        </div>
      </div>

      {/* Exit hint at bottom */}
      <div style={styles.exitHint} onClick={onExit}>
        Press ESC to leave duel
      </div>
    </div>
  )
}

const styles = {
  container: {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    fontFamily: "'Georgia', serif",
  },
  topBar: {
    textAlign: 'center',
  },
  vsLabel: {
    fontSize: 14,
    color: '#c9a533',
    letterSpacing: 6,
    marginBottom: 4,
  },
  opponentName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e8dcc8',
    textShadow: '0 0 20px rgba(201,165,51,0.4)',
    letterSpacing: 3,
  },
  healthBars: {
    position: 'absolute',
    top: 80,
    left: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    width: 220,
  },
  healthRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  healthLabel: {
    fontSize: 10,
    color: '#c9a53399',
    letterSpacing: 1,
    width: 60,
    textAlign: 'right',
  },
  healthBarBg: {
    flex: 1,
    height: 8,
    background: 'rgba(13, 13, 26, 0.7)',
    borderRadius: 4,
    border: '1px solid #c9a53344',
    overflow: 'hidden',
  },
  healthBarFill: {
    height: '100%',
    borderRadius: 4,
    transition: 'width 0.3s',
  },
  exitHint: {
    background: 'rgba(13, 13, 26, 0.7)',
    border: '1px solid #c9a53366',
    borderRadius: 20,
    padding: '8px 20px',
    color: '#c9a53399',
    fontSize: 13,
    pointerEvents: 'auto',
    cursor: 'pointer',
  },
}
