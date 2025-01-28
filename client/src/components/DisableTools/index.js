import { useEffect } from "react";

const DisableTools = () => {
  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
    };

    const handleKeyDown = (e) => {
      const forbiddenKeys = [
        { key: 'F12' },
        { key: 'I', ctrlKey: true, shiftKey: true },
        { key: 'U', ctrlKey: true },
        { key: 'S', ctrlKey: true },
      ];

      for (const forbiddenKey of forbiddenKeys) {
        const allConditionsMet = Object.keys(forbiddenKey).every(
          (key) => e[key] === forbiddenKey[key]
        );

        if (allConditionsMet) {
          e.preventDefault();
          alert("Esta acción está deshabilitada.");
          break;
        }
      }
    };

    // document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      // document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
};

export default DisableTools;