import { useState } from "react";

function HomePage() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <div style={styles.buttonContainer}>
        <button onClick={increment} style={styles.button}>+</button>
        <button onClick={decrement} style={styles.button}>-</button>
        <button onClick={reset} style={styles.resetButton}>Reset</button>
      </div>
    </div>
  );
}

export default HomePage;