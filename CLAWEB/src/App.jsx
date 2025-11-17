import React, { useState } from 'react'
import Login from './Login'
import Home from './Home'
import WatchPage from './WatchPage'
import Intro from './Intro'

import { Routes, Route, Navigate, useNavigate } from "react-router-dom"

function App() {

  const [username, setUsername] = useState(null);
  const [likedVideos, setLikedVideos] = useState([]);
  const [watchLater, setWatchLater] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [dislikedVideos, setDislikedVideos] = useState([]);
  const [showIntro, setShowIntro] = useState(false);

  const navigate = useNavigate();

  // Handle login
  const handleLogin = (name) => {
    setUsername(name);
    setShowIntro(true);     // 👈 show intro FIRST
    navigate("/intro");     // 👈 go to intro page
  };

  // LIKE button
  const addToLiked = (video) => {
    setLikedVideos((prev) => {
      const exists = prev.find((v) => v.id === video.id);

      if (exists) {
        return prev.filter((v) => v.id !== video.id);
      } else {
        setDislikedVideos((d) => d.filter((v) => v.id !== video.id));
        return [...prev, video];
      }
    });
  };

  // DISLIKE button
  const addToDisliked = (video) => {
    setDislikedVideos((prev) => {
      const exists = prev.find((v) => v.id === video.id);

      if (exists) {
        return prev.filter((v) => v.id !== video.id);
      } else {
        setLikedVideos((l) => l.filter((v) => v.id !== video.id));
        return [...prev, video];
      }
    });
  };

  const addToWatchLater = (video) => {
    setWatchLater((prev) => [...prev, video]);
  };

  const addToDownloads = (video) => {
    setDownloads((prev) => [...prev, video]);
  };

  return (
    <Routes>

      {/* LOGIN PAGE */}
      <Route path="/login" element={<Login onLogin={handleLogin} />} />

      {/* INTRO VIDEO PAGE */}
      <Route
        path="/intro"
        element={
          showIntro ? (
            <Intro
              onEnd={() => {
                setShowIntro(false);
                navigate("/home");      // 👈 after video → go to Home
              }}
            />
          ) : (
            <Navigate to="/home" />
          )
        }
      />

      {/* HOME PAGE */}
      <Route
        path="/home"
        element={
          username ? (
            <Home
              username={username}
              likedVideos={likedVideos}
              watchLater={watchLater}
              downloads={downloads}
            />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      {/* WATCH PAGE */}
      <Route
        path="/watch/:id"
        element={
          username ? (
            <WatchPage
              addToLiked={addToLiked}
              addToDisliked={addToDisliked}
              addToWatchLater={addToWatchLater}
              addToDownloads={addToDownloads}
              likedVideos={likedVideos}
              dislikedVideos={dislikedVideos}
            />
          ) : (
            <Navigate to="/login" />
          )

          
        }
      />

      {/* DEFAULT */}
      <Route path="*" element={<Navigate to="/login" />} />

     
    </Routes>
  );
}

export default App;
