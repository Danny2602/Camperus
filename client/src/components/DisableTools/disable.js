import { useEffect } from "react";

function Disable() {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey && event.key === 'u') || (event.ctrlKey && event.key === 's')) {
        event.preventDefault();
        alert("Esta acción está deshabilitada.");
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}

export default Disable;