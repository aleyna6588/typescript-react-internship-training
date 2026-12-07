
import { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div>
      <h1>Day 7 - Digital Clock</h1>

      <h2>{time.toLocaleTimeString()}</h2>

      <p>React useEffect Practice</p>
    </div>
  );
}

export default App;
