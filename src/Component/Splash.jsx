import React, { useEffect, useState } from "react";
import "./splash.css";

export default function Splash({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true); // start fade out
      setTimeout(() => onFinish(), 1000); // remove splash after fade
    }, 2500); // splash visible for 2.5s

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`splash-container ${fadeOut ? "fade-out" : ""}`}>
      <h1 className="splash-title">YouthNation</h1>
    </div>
  );
}
