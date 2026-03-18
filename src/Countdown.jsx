import React, { useState, useEffect } from 'react';

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    console.log("Countdown Component Mounted");

    // Performs side effect (timer) on mount
    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerId); // Stop at 0
          return 0;
        }
        return prevTime - 1; // Update UI every second
      });
    }, 1000);

    // Clears the timer on unmount using cleanup function 
    return () => {
      console.log("Countdown Component Unmounted (Interval Cleared)");
      clearInterval(timerId); 
    };
  }, []);

  return (
    <div style={{ padding: '15px', border: '2px solid #ff4757', borderRadius: '8px', textAlign: 'center' }}>
      <h2>Countdown: {timeLeft}s</h2>
      {timeLeft === 0 && <p style={{ color: '#ff4757', fontWeight: 'bold' }}>Timer Finished!</p>}
    </div>
  );
};

export default Countdown;