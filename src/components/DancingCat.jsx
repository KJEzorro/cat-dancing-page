import catSvg from '../assets/images/cat.svg';
import styles from './DancingCat.module.css';

const SPEED_MAP = {
  slow: '1.6s',
  normal: '0.8s',
  fast: '0.4s',
};

export default function DancingCat({ isPlaying, speed, onToggle }) {
  const duration = SPEED_MAP[speed] || SPEED_MAP.normal;

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle?.();
    }
  };

  return (
    <div className={styles.stage}>
      {/* 배경 음표 파티클 */}
      {isPlaying && (
        <div className={styles.particles}>
          {['♪', '♫', '♬', '🎵', '🎶', '♩'].map((note, i) => (
            <span
              key={i}
              className={styles.note}
              style={{ '--delay': `${i * 0.4}s`, '--pos': `${10 + i * 14}%` }}
            >
              {note}
            </span>
          ))}
        </div>
      )}

      {/* 고양이 */}
      <div
        className={`${styles.catWrapper} ${isPlaying ? styles.dancing : ''}`}
        style={{ '--duration': duration }}
        role="button"
        tabIndex={0}
        aria-label={isPlaying ? '고양이 댄스 정지' : '고양이 댄스 시작'}
        onClick={onToggle}
        onKeyDown={handleKey}
      >
        <img src={catSvg} alt="고양이" className={styles.cat} />
      </div>

      {/* 그림자 */}
      <div className={`${styles.shadow} ${isPlaying ? styles.shadowAnimate : ''}`} />
    </div>
  );
}
