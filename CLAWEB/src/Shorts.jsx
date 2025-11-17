import React, { useState } from "react";
import { useSwipeable } from "react-swipeable"; // for swipe up/down
import "./Shorts.css";

function Shorts({ shortsData, addToLiked, addToDisliked, likedVideos, dislikedVideos }) {
  const [index, setIndex] = useState(0);

  const currentShort = shortsData[index];
  const isLiked = likedVideos.some((v) => v.id === currentShort.id);
  const isDisliked = dislikedVideos.some((v) => v.id === currentShort.id);

  const nextShort = () => {
    if (index < shortsData.length - 1) setIndex(index + 1);
    else setIndex(0); // loop to top
  };

  const prevShort = () => {
    if (index > 0) setIndex(index - 1);
    else setIndex(shortsData.length - 1);
  };

  // swipe listeners (mobile feel)
  const handlers = useSwipeable({
    onSwipedUp: nextShort,
    onSwipedDown: prevShort,
    delta: 50
  });

  return (
    <div className="shorts-container" {...handlers}>
      <video
        key={currentShort.id}
        src={currentShort.video}
        className="shorts-video"
        autoPlay
        loop
        muted={false}
      />

      <div className="shorts-info">
        <h3>{currentShort.title}</h3>

        <div className="shorts-actions">
          <button
            onClick={() => addToLiked(currentShort)}
            className={isLiked ? "short-btn active-like" : "short-btn"}
          >
            👍
          </button>

          <button
            onClick={() => addToDisliked(currentShort)}
            className={isDisliked ? "short-btn active-dislike" : "short-btn"}
          >
            👎
          </button>
        </div>
      </div>
    </div>
  );
}

export default Shorts;
