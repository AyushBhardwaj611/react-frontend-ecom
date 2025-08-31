// this is an example of the custom hook useWindowSize.js
import { useState, useEffect } from 'react';


function useWindowSize() {
  const [windowSize, setWindowSize] = useState([window.innerWidth, window.innerHeight]);

  useEffect(() => {
    function handleResize() {
      setWindowSize([window.innerWidth, window.innerHeight]);
    }

    window.addEventListener("resize", handleResize);

    // cleanup on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // hook should return the size, not the cleanup
  return windowSize;
}

export default useWindowSize;

/* we add the hook to the component when it is mounted on to the DOM
when the component is unmounted...the hook will clean up by removing the event listener
because it is of no longer use since the component itself got cleaned up. */


// This is an example of the custom hook useWindowSize.js
// This hook can be used to get the current window size in a React component.
// It returns the current window size as an array [width, height]