import './styles/global.css';
import styles from './App.module.css';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';

export default function App() {
  const { isPlaying, speed, toggle, changeSpeed } = useAnimation(true);

  return (
    <main className={styles.app}>
      <h1 className={styles.title}>🐱 댄싱 캣</h1>
      <p className={styles.subtitle}>{isPlaying ? '신나게 춤추는 중!' : '춤을 기다리는 중...'}</p>

      <DancingCat isPlaying={isPlaying} speed={speed} onToggle={toggle} />

      <AnimationControls
        isPlaying={isPlaying}
        speed={speed}
        onToggle={toggle}
        onSpeedChange={changeSpeed}
      />

      <p className={styles.hint}>버튼을 눌러 고양이와 함께 춤춰요!</p>
    </main>
  );
}
