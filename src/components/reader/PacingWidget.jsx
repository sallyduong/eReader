import { useState } from 'react'
import { usePacing } from '../../hooks/usePacing.js'
import { formatShortDate } from '../../utils/dateUtils.js'
import styles from './PacingWidget.module.css'

export default function PacingWidget({ book }) {
  const pacing = usePacing(book)
  const percent = Math.round(pacing.progressFraction * 100)
  const [competitiveMode, setCompetitiveMode] = useState(true)

  return (
    <div>
      {pacing.tier !== 'plain' && (
        <div className={styles.toggleRow}>
          <span className={styles.toggleLabel}>Competitive Mode</span>
          <button
            className={styles.toggleSwitch}
            data-on={competitiveMode}
            onClick={() => setCompetitiveMode((v) => !v)}
            aria-pressed={competitiveMode}
            aria-label="Toggle Competitive Mode"
          >
            <span className={styles.toggleKnob} />
          </button>
        </div>
      )}

      <div className={styles.progressRow}>
        <span className={styles.percent}>{percent}%</span>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${percent}%` }} />
        </div>
      </div>
      <div className={styles.pageInfo}>
        Page {book.currentPage ?? 0} of {book.lengthPages}
      </div>

      {pacing.tier === 'plain' && (
        <div className={styles.plainNote}>No deadline set — reading at your own pace.</div>
      )}

      {pacing.tier !== 'plain' && competitiveMode && (
        <div className={styles.paceRow}>
          <span className={styles.paceLabel} data-status={pacing.status}>
            {pacing.status === 'ahead' ? 'On Track' : 'Behind Pace'}
          </span>
          <span className={styles.deadlineInfo}>
            Deadline {formatShortDate(book.deadline)}, {pacing.daysRemaining} Days Left
          </span>
        </div>
      )}

      {pacing.tier === 'deadline-and-peers' && competitiveMode && (
        <div className={styles.peers}>
          <div className={styles.peersTitle}>Peer Progress</div>
          {pacing.peerComparison.map((peer) => {
            const peerPercent = Math.round((peer.currentPage / book.lengthPages) * 100)
            return (
              <div key={peer.peerName} className={styles.peerRow}>
                <span className={styles.peerName}>{peer.peerName}</span>
                <div className={styles.peerTrack}>
                  <div className={styles.peerFill} style={{ width: `${peerPercent}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
