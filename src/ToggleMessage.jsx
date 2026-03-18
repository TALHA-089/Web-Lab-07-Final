import React, { useState, useEffect } from 'react';
import ChildMessage from './ChildMessage';

const ToggleMessage = () => {
  // Scalable state structure for multiple independent messages
  const [toggles, setToggles] = useState({
    msg1: false,
    msg2: false
  });

  useEffect(() => {
    console.log("ToggleMessage Component Mounted");
    return () => console.log("ToggleMessage Component Unmounted");
  }, []);

  const handleToggle = (key) => {
    setToggles((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', borderRadius: '8px' }}>
      <h3>Toggle Messages</h3>

      <div style={{ marginBottom: '15px' }}>
        <button onClick={() => handleToggle('msg1')} style={styles.button}>
          {toggles.msg1 ? 'Hide' : 'Show'} Message 1
        </button>
        {/* Renders component only if condition is true, passing message as a prop*/}
        {toggles.msg1 && <ChildMessage id="1" message="Hello! This is the first toggleable message." />}
      </div>

      <div>
        <button onClick={() => handleToggle('msg2')} style={styles.button}>
          {toggles.msg2 ? 'Hide' : 'Show'} Message 2
        </button>
        {toggles.msg2 && <ChildMessage id="2" message="React lifecycle concepts are powerful!" />}
      </div>
    </div>
  );
};

const styles = {
  button: { padding: '8px 12px', cursor: 'pointer' }
};

export default ToggleMessage;