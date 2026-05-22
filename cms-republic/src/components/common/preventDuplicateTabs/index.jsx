import { useEffect } from "react";

const PreventDuplicateTabs = () => {
  useEffect(() => {
    const channel = new BroadcastChannel("preventDuplicateTabs");
    const styleId = "duplicate-tab-style";
    const overlayId = "duplicate-tab-overlay";

    const createOverlay = () => {
      if (document.getElementById(overlayId)) return;

      const overlay = document.createElement("div");
      overlay.id = overlayId;
      overlay.innerHTML = `
        <div class="overlay-content" tabindex="0">
          <h1>⚠️ Duplicate Tab Detected</h1>
          <p>This website is already open in another tab. <b>Close this tab</b> or <b>close all other open tabs</b> to continue.</p>
        </div>
      `;
      document.body.appendChild(overlay);

      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.innerHTML = `
          #${overlayId} {
            position: fixed;
            top: 0; left: 0;
            width: 100vw; height: 100vh;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            font-family: Arial, sans-serif;
            z-index: 9999;
            pointer-events: all;
          }
          .overlay-content {
            background: rgba(255, 255, 255, 0.1);
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 10px rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(8px);
            max-width: 400px;
            animation: fadeIn 0.5s ease-in-out;
            outline: none;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }
        `;
        document.head.appendChild(style);
      }

      document.body.style.pointerEvents = "none";
      document.body.style.userSelect = "none";
      document.title = "Duplicate Tab - Close Me!";

      overlay.querySelector(".overlay-content")?.focus();
    };

    channel.onmessage = (event) => {
      if (event.data === "alreadyOpen") {
        createOverlay();
      }
    };

    setTimeout(() => {
      channel.postMessage("alreadyOpen");
    }, 200);

    return () => {
      channel.close();

      const overlay = document.getElementById(overlayId);
      if (overlay) overlay.remove();

      const style = document.getElementById(styleId);
      if (style) style.remove();

      // Restore pointer events
      document.body.style.pointerEvents = "";
      document.body.style.userSelect = "";
    };
  }, []);

  return null;
};

export default PreventDuplicateTabs;
