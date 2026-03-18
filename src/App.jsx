import React, { useState, useEffect } from 'react';
import ToggleMessage from './ToggleMessage';
import Countdown from './Countdown';

const App = () => {
  const [showCountdown, setShowCountdown] = useState(false);

  useEffect(() => {
    console.log("App Component Mounted");
    return () => console.log("App Component Unmounted");
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Lab 7: Conditional Rendering</h1>
      
      {/* Exercise 1 & 2: Multiple toggles and props */}
      <ToggleMessage />

      <hr style={{ margin: '20px 0' }} />

      {/* Exercise 3: Timer with Cleanup  */}
      <h3>Countdown Timer Test</h3>
      <button 
        onClick={() => setShowCountdown(!showCountdown)}
        style={{ padding: '10px 15px', marginBottom: '15px', cursor: 'pointer' }}
      >
        {showCountdown ? 'Destroy Countdown Component' : 'Mount Countdown Component'}
      </button>

      {/* Toggles the Countdown component to trigger mounting/unmounting  */}
      {showCountdown && <Countdown />}
    </div>
  );
};

export default App;