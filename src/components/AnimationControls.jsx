import styles from './AnimationControls.module.css';

const SPEEDS = [
  { key: 'slow', label: '느리게', emoji: '🐢' },
  { key: 'normal', label: '보통', emoji: '🐱' },
  { key: 'fast', label: '빠르게', emoji: '⚡' },
];

export default function AnimationControls({ isPlaying, speed, onToggle, onSpeedChange }) {
  return (
    <div className={styles.controls}>
      <button
        className={`${styles.toggleBtn} ${isPlaying ? styles.playing : styles.paused}`}
        onClick={onToggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        {isPlaying ? '⏸ 정지' : '▶ 시작'}
      </button>

      <div className={styles.speedGroup} role="group" aria-label="속도 선택">
        {SPEEDS.map(({ key, label, emoji }) => (
          <button
            key={key}
            className={`${styles.speedBtn} ${speed === key ? styles.active : ''}`}
            onClick={() => onSpeedChange(key)}
            aria-pressed={speed === key}
          >
            {emoji} {label}
          </button>
        ))}
      </div>
    </div>
  );
}
