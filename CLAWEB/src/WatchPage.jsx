import React, {useState} from 'react'
import { useLocation, useParams } from "react-router-dom";
import "./WatchPage.css";

function WatchPage({
  addToLiked,
  addToDisliked,
  addToWatchLater,
  addToDownloads,
  likedVideos,
  dislikedVideos
}) {


  const { id } = useParams();
  const location = useLocation();

  // SAFE ACCESS (prevents crash)
  const video = location.state?.video;

  const isLiked = likedVideos.some((v) => v.id === video.id);
  const isDisliked = dislikedVideos.some((v) => v.id === video.id);
  const [isSubscribed, setIsSubscribed] = useState(false);


  if (!video) {
    return <h2 className="not-found">Video not found</h2>;
  }

  const recommendations = [
  {
    id: 10,
    title: "Learn React in 10 mins",
    url: "https://www.youtube.com/embed/Yi9JkQSyfsI?si=_qoWecvU4kRKBBxi"
  },
  {
    id: 11,
    title: "Nature Sounds - Relaxing",
    url: "https://www.youtube.com/embed/1ZYbU82GVz4"
  },
  {
    id: 12,
    title: "Funny Animals Compilation",
    url: "https://www.youtube.com/embed/2Vv-BfVoq4g"
  }
];


  return (
    <div className="watch-container">
      
      {/* LEFT SIDE */}
      <div className="watch-left">

        <iframe
          src={video.url}
          title={video.title}
          className="watch-video"
          allowFullScreen
        />

        <h2 className="video-title">{video.title}</h2>

        <div className="actions">

  <button
    onClick={() => addToLiked(video)}
    className={isLiked ? "btn active-like" : "btn"}
  >
    👍 Like
  </button>

  <button
    onClick={() => addToDisliked(video)}
    className={isDisliked ? "btn active-dislike" : "btn"}
  >
    👎 Dislike
  </button>

  <button onClick={() => addToWatchLater(video)} className="btn">
    ⏰ Watch Later
  </button>

  <button onClick={() => addToDownloads(video)} className="btn">
    ⬇ Download
  </button>

</div>


        {/* Channel Section */}
        <div className="channel-box">
          <img
            src="/claweb logo 1.JPG"
            className="channel-pic"
            alt="channel"
          />
          <div>
            <h3 className="channel-name">Claweb Channel</h3>
            <p className="subs">1.2M subscribers</p>
          </div>
          <button
  className={isSubscribed ? "sub-btn subscribed" : "sub-btn"}
  onClick={() => setIsSubscribed(!isSubscribed)}
>
  {isSubscribed ? "Subscribed" : "Subscribe"}
</button>

        </div>

        {/* Comments */}
        <div className="comments-section">
          <h3>Comments</h3>
          <textarea placeholder="Add a public comment..." />

          <div className="comment-item">
            <strong>Swetha</strong>
            <p>Great video!</p>
          </div>

          <div className="comment-item">
            <strong>Iris</strong>
            <p>This is awesome 🔥</p>
          </div>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="watch-right">
  <h3 className="recommend-title">Recommended</h3>

  {recommendations.map((rec) => (
    <div key={rec.id} className="recommend-card">

      <iframe
        src={rec.url}
        title={rec.title}
        className="recommend-video"
        allowFullScreen
      />

      <p className="recommend-text">{rec.title}</p>
    </div>
  ))}
</div>


    </div>
  );
}

export default WatchPage;
