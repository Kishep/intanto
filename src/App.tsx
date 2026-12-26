import styles from './App.module.css';
import { WaitCard } from './waits/WaitCard';

export default function App() {
  return (
    <main className={styles.cards}>
      <WaitCard id="tea" />
      <WaitCard id="moka" />
    </main>
  );
}
