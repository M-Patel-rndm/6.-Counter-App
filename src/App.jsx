import React, { useState } from "react";
import "./App.css";
function Counter({ count, setCount }) {
  return (
    <div className="box">
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)} disabled={count === 0}>
        Decrease
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
      {count > 10 && <p className="warn">Warning: Counter exceeded 10!</p>}
    </div>
  );
}
export default function App() {
  const [count, setCount] = useState(0);
  return <Counter count={count} setCount={setCount} />;
}
