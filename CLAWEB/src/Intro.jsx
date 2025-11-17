import React from "react";
import "./Intro.css";

function Intro({ onEnd }) {
  return (
    <div className="intro-container">
      <video
        className="intro-video"
        src="/intro.mp4"       // <-- put your video in public/intro.mp4
        autoPlay
        muted={false}          // 🔊 SOUND ON
        onEnded={onEnd}        // 👈 Call App.jsx when done
        playsInline
      />
    </div>
  );
}

export default Intro;
