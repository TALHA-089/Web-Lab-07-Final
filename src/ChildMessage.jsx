import React, { useEffect } from 'react';

const ChildMessage = ({ message, id }) => {
  useEffect(() => {
    // Logs when the component is added to the DOM
    console.log(`ChildMessage (${id}) Mounted`); 

    // Cleanup function runs before unmounting
    return () => {
      console.log(`ChildMessage (${id}) Unmounted`); 
    };
  }, [id]); // Empty or static dependency array ensures this only runs on mount/unmount 

  return (
    <div style={{ padding: '10px', backgroundColor: '#eef', margin: '8px 0', borderRadius: '4px' }}>
      <p style={{ margin: 0 }}>{message}</p>
    </div>
  );
};

export default ChildMessage;