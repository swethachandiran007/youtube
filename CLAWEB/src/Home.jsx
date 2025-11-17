import React, { useState } from 'react';
import "./Home.css";
import logo from "./claweb logo 1.JPG";
import profile from "./download (9) 1.JPG";
import cwhome from "./cwhome.png"
import cwshopping from "./cwshopping.png"
import cwmusic from "./cwmusic.png"
import cwlive from "./cwlive.png"
import cwhistory from "./cwhistory.png"
import cwgaming from "./cwgaming.png"
import cwnews from "./cwnews.jpg"
import cwsearch from "./cwsearch.jpg"
import {useNavigate} from "react-router-dom"

function Home({ username, likedVideos, watchLater, downloads }) {
 

  const navigate = useNavigate();


  const openVideo = (video) => {
    navigate(`/watch/${video.id}`, {state: video})
  }

  const [searchTerm, setSearchTerm] = useState("");

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    setSearchQuery(searchTerm.trim());
  }

 

      
  const menuItems =[
    { name: "Home", icon: cwhome},
    { name: "Shorts", icon: cwshopping},
    { name: "History", icon: cwhistory},
    { name: "Likedvideos", icon: cwhistory},
    { name: "Watchlater", icon: cwhistory},
    { name: "Fashion", icon: cwshopping},
    { name: "Music", icon: cwmusic},
    { name: "Live", icon: cwlive},
    { name: "Gaming", icon: cwgaming},
    { name: "NEWS", icon: cwnews},
    { name: "Downloads", icon: cwnews},
    
  ];

  const allVideos = {
  Home: [
    
    { id: 1, title: "The Origin of Tamil Launguage.", url: "https://www.youtube.com/embed/pv8q8c7wRRM?si=etqbBguRukZAmAb_" },
    { id: 2, title: "Motivational Talk.", url: "https://www.youtube.com/embed/oTe4f-bBEKg?si=6JwbIt_-gn5AGUl4" },
    { id: 3, title: "Nature Documentary.", url: "https://www.youtube.com/embed/JkaxUblCGz0?si=l1LGT2z7Kq_DCsLo" },
    { id: 4, title: "Coding Music.", url: "https://www.youtube.com/embed/Zb1zVeXLUf8?si=boZ8AmspDBGauJBY" },
    { id: 5, title: "Funny Cats Compilation.", url: "https://www.youtube.com/embed/NsUWXo8M7UA?si=dOJUe7CbiUdtGvSR" },
    { id: 6, title: "Space Exploration.", url: "https://www.youtube.com/embed/uSMGENDH_QI?si=Yr2zZfE89rJdMLpe" },
    { id: 7, title: "Coding Music", url: "https://www.youtube.com/embed/Zb1zVeXLUf8?si=boZ8AmspDBGauJBY" },
    { id: 8, title: "Funny Cats Compilation", url: "https://www.youtube.com/embed/NsUWXo8M7UA?si=dOJUe7CbiUdtGvSR" },
    { id: 9, title: "Space Exploration", url: "https://www.youtube.com/embed/uSMGENDH_QI?si=Yr2zZfE89rJdMLpe" },
    { id: 10, title: "The Origin of Tamil Launguage", url: "https://www.youtube.com/embed/pv8q8c7wRRM?si=etqbBguRukZAmAb_" },
    { id: 11, title: "Motivational Talk", url: "https://www.youtube.com/embed/oTe4f-bBEKg?si=6JwbIt_-gn5AGUl4" },
    { id: 12, title: "Nature Documentary", url: "https://www.youtube.com/embed/JkaxUblCGz0?si=l1LGT2z7Kq_DCsLo" },
  ],

  Fashion: [{ id: 13, title: "The Row: An Exploration of the Olsen Sisters' Fashion Philosophy, Design and Stores", url: "https://www.youtube.com/embed/Yi9JkQSyfsI?si=_qoWecvU4kRKBBxi" },
            { id: 14, title: "The Entire History of The Met Gala", url: "https://www.youtube.com/embed/xmy4Hgkkvls?si=IhIM4WNFDdIPM5pe" },
            { id: 15, title: "Met Gala 2025: 64 looks in under 4 minutes", url: "https://www.youtube.com/embed/j0vF9vnvrLI?si=WgOuE_bP-W8d4aT1" },  
            { id: 16, title: "Blackpink Jennie Kim on Attending Her First Met Gala ", url: "https://www.youtube.com/embed/HUbq5p45eVw?si=S1qhA5_Twmzf8DaO" },  
            { id: 17, title: "BTS GLAMBOT: Behind the Scenes at Grammys 2022 | E! Red Carpet & Award Shows", url: "https://www.youtube.com/embed/vU-qzaGFFSA?si=4fUfPcZxGh4dzU2Q" }, 
            { id: 18, title: "Top 10 Fashion Designers of All Time 👗 | The Icons Who Shaped Fashion Forever", url: "https://www.youtube.com/embed/qcDVHP5Mj5g?si=gFwNROke2Gjfs6Sn" }, 
            { id: 19, title: "Style Tips from Fashion Icons | 10 Things we can Learn from Stylish Celebrity Women", url: "https://www.youtube.com/embed/rHUawAttlwI?si=UfK-nbxkf5x7W8nG" },
            { id: 20, title: "BTS GLAMBOT: Behind the Scenes at Grammys 2022 | E! Red Carpet & Award Shows", url: "https://www.youtube.com/embed/vU-qzaGFFSA?si=4fUfPcZxGh4dzU2Q" }, 
            { id: 21, title: "Top 10 Fashion Designers of All Time 👗 | The Icons Who Shaped Fashion Forever", url: "https://www.youtube.com/embed/qcDVHP5Mj5g?si=gFwNROke2Gjfs6Sn" }, 
            { id: 22, title: "Style Tips from Fashion Icons | 10 Things we can Learn from Stylish Celebrity Women", url: "https://www.youtube.com/embed/rHUawAttlwI?si=UfK-nbxkf5x7W8nG" },
            { id: 23, title: "The Row: An Exploration of the Olsen Sisters' Fashion Philosophy, Design and Stores", url: "https://www.youtube.com/embed/Yi9JkQSyfsI?si=_qoWecvU4kRKBBxi" },
            { id: 24, title: "The Entire History of The Met Gala", url: "https://www.youtube.com/embed/xmy4Hgkkvls?si=IhIM4WNFDdIPM5pe" },
            { id: 25, title: "Met Gala 2025: 64 looks in under 4 minutes", url: "https://www.youtube.com/embed/j0vF9vnvrLI?si=WgOuE_bP-W8d4aT1" },  
            { id: 26, title: "Blackpink Jennie Kim on Attending Her First Met Gala ", url: "https://www.youtube.com/embed/HUbq5p45eVw?si=S1qhA5_Twmzf8DaO" },
  ],
  Music: [{ id: 27, title: "Amma Song - Lyric Video| KANAM | Sharwanand, Ritu Varma | Jakes Bejoy | Sid Sriram", url: "https://www.youtube.com/embed/n5N4m_YwNcQ?si=5U7yVjtD06k3JSY3" },
  { id: 28, title: "Thangameenkal - Aanandha Yaazhai Video | Ram | Yuvanshankar Raja", url: "https://www.youtube.com/embed/0AqW1YpIR2o?si=vK5TqMMtZbYPcTae" },
  { id: 29, title: "Family Paattu - Veetla Vishesham | RJ Balaji | Boney Kapoor | Girishh G | Jairam | Bombay Jayashri", url: "https://www.youtube.com/embed/bRKPHd8Oous?si=kZ5zxV2Jr0FhVftp" },
  { id: 30, title: "The sisters english song", url: "https://www.youtube.com/embed/H85NjkBXHCs?si=UstGAy5khqlbRwm5" },
  { id: 31, title: "BTS (방탄소년단) '봄날 (Spring Day)' @ A Butterful Getaway with BTS", url: "https://www.youtube.com/embed/5UB8dL4WcCU?si=xV4KFHo2qCRdxE_l" },
  { id: 32, title: "BLACKPINK - ‘뛰어(JUMP) M/V", url: "https://www.youtube.com/embed/CgCVZdcKcqY?si=UqxhPFvj6XDUTqRD" },
  { id: 33, title: "The sisters english song", url: "https://www.youtube.com/embed/H85NjkBXHCs?si=UstGAy5khqlbRwm5" },
  { id: 34, title: "BTS (방탄소년단) '봄날 (Spring Day)' @ A Butterful Getaway with BTS", url: "https://www.youtube.com/embed/5UB8dL4WcCU?si=xV4KFHo2qCRdxE_l" },
  { id: 35, title: "BLACKPINK - ‘뛰어(JUMP) M/V", url: "https://www.youtube.com/embed/CgCVZdcKcqY?si=UqxhPFvj6XDUTqRD" },
],

  Live: [{ id: 36, title: "Live | Pakistan vs Sri Lanka ODI Series 2025 | 2ND ODI | PCB | M3V1U", url: "https://www.youtube.com/embed/hM9b8P79DLA?si=yD7NxJmusj9_9ziK" },
         { id: 37, title: "🔴LIVE: Today Headlines - 14 Nov 2025 | 11 மணி தலைப்புச் செய்திகள் | Headlines | PM Modi | TAMILNADU", url: "https://www.youtube.com/embed/iiyZAY9jt_E?si=rUakuvDPqrjtE_8z" },
         { id: 38, title: "🔴LIVE NEWS TODAY: இன்றைய முக்கிய செய்திகள் | Today Breaking News Tamil | NewsTamil 24X7", url: "https://www.youtube.com/embed/gynWNinqmjw?si=pqlnHAjps3LssIyM" },
         { id: 39, title: "🔴LIVE: பிஹாரில் ஆட்சியை தக்கவைத்தது பாஜக கூட்டணி | Bihar Election Result 2025 | NDA", url: "https://www.youtube.com/embed/yFUyLvDxOKw?si=10APedDqwIBJvm7u" },
         { id: 40, title: "🔴LIVE 24/7! Wizards of Waverly Place Season 1 Full Episodes!", url: "https://www.youtube.com/embed/QUqzNe89kh8?si=ygiDasH_CixTSp__" },
         { id: 41, title: "🔴 24/7 LIVE: Wildlife & Nature Documentaries | Love Nature", url: "https://www.youtube.com/embed/daqB3i9WYIY?si=Nm2EDczWUiu2hPjY" },
         { id: 42, title: "🔴LIVE: பிஹாரில் ஆட்சியை தக்கவைத்தது பாஜக கூட்டணி | Bihar Election Result 2025 | NDA", url: "https://www.youtube.com/embed/yFUyLvDxOKw?si=10APedDqwIBJvm7u" },
         { id: 43, title: "🔴LIVE 24/7! Wizards of Waverly Place Season 1 Full Episodes!", url: "https://www.youtube.com/embed/QUqzNe89kh8?si=ygiDasH_CixTSp__" },
         { id: 44, title: "🔴 24/7 LIVE: Wildlife & Nature Documentaries | Love Nature", url: "https://www.youtube.com/embed/daqB3i9WYIY?si=Nm2EDczWUiu2hPjY" },
         { id: 45, title: "Live | Pakistan vs Sri Lanka ODI Series 2025 | 2ND ODI | PCB | M3V1U", url: "https://www.youtube.com/embed/hM9b8P79DLA?si=yD7NxJmusj9_9ziK" },
         { id: 46, title: "🔴LIVE: Today Headlines - 14 Nov 2025 | 11 மணி தலைப்புச் செய்திகள் | Headlines | PM Modi | TAMILNADU", url: "https://www.youtube.com/embed/iiyZAY9jt_E?si=rUakuvDPqrjtE_8z" },
         { id: 47, title: "🔴LIVE NEWS TODAY: இன்றைய முக்கிய செய்திகள் | Today Breaking News Tamil | NewsTamil 24X7", url: "https://www.youtube.com/embed/gynWNinqmjw?si=pqlnHAjps3LssIyM" },

  ],

  NEWS: [{ id: 48, title: " India Builds New Airbase 30 Kms Away from China Border | Vantage with Palki Sharma | N18G", url: "https://www.youtube.com/embed/4KVN7KMGQYQ?si=zn36m-UnRD7cUJhC" },
  { id: 49, title: "In India, New Delhi blast leaves 13 dead • FRANCE 24 English", url: "https://www.youtube.com/embed/LPPdicChsJ4?si=feEYYja77fSC5UNX" },
  { id: 50, title: "Health care premiums expected to rise for Affordable Care Act enrollees", url: "https://www.youtube.com/embed/8Bpict0tiNg?si=e_qfDdrPJdwneVVf" },
  { id: 51, title: "FULL SPEECH: BTS RM Makes History at APEC Summit with Powerful Message on K-Pop & Creativity | AA1G", url: "https://www.youtube.com/embed/rTeMsiXMdrs?si=xA-zDlzpAAkRFQYb" },
  { id: 52, title: "🔴LIVE NEWS TODAY: இன்றைய முக்கிய செய்திகள் | Today Breaking News Tamil | NewsTamil 24X7", url: "https://www.youtube.com/embed/gynWNinqmjw?si=pqlnHAjps3LssIyM" },
  { id: 53, title: "🔴LIVE: பிஹாரில் ஆட்சியை தக்கவைத்தது பாஜக கூட்டணி | Bihar Election Result 2025 | NDA", url: "https://www.youtube.com/embed/yFUyLvDxOKw?si=10APedDqwIBJvm7u" },
  { id: 54, title: "FULL SPEECH: BTS RM Makes History at APEC Summit with Powerful Message on K-Pop & Creativity | AA1G", url: "https://www.youtube.com/embed/rTeMsiXMdrs?si=xA-zDlzpAAkRFQYb" },
  { id: 55, title: "🔴LIVE NEWS TODAY: இன்றைய முக்கிய செய்திகள் | Today Breaking News Tamil | NewsTamil 24X7", url: "https://www.youtube.com/embed/gynWNinqmjw?si=pqlnHAjps3LssIyM" },
  { id: 56, title: "🔴LIVE: பிஹாரில் ஆட்சியை தக்கவைத்தது பாஜக கூட்டணி | Bihar Election Result 2025 | NDA", url: "https://www.youtube.com/embed/yFUyLvDxOKw?si=10APedDqwIBJvm7u" },
  { id: 57, title: " India Builds New Airbase 30 Kms Away from China Border | Vantage with Palki Sharma | N18G", url: "https://www.youtube.com/embed/4KVN7KMGQYQ?si=zn36m-UnRD7cUJhC" },
  { id: 58, title: "In India, New Delhi blast leaves 13 dead • FRANCE 24 English", url: "https://www.youtube.com/embed/LPPdicChsJ4?si=feEYYja77fSC5UNX" },
  { id: 59, title: "Health care premiums expected to rise for Affordable Care Act enrollees", url: "https://www.youtube.com/embed/8Bpict0tiNg?si=e_qfDdrPJdwneVVf" },
],
  Gaming: [],
  
  History: [{ id: 6, title: "video6", url: "..." }],

  // FIXED NAMES
  "Likedvideos": likedVideos,
  "Watchlater": watchLater,

  Downloads: downloads,
};

 
  const [activeMenu, setActiveMenu] = useState("Home");
  const[dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown =() => setDropdownOpen(!dropdownOpen);

  return (
    <div className="home-container">
      <header className='top-nav'>
        <div className='logo'>
          <img src={logo} alt="Claweb Logo" className="logo-img" /> <span>Claweb</span>
        </div>
        <div className='search-bar'>
          <input 
            type="text"
            placeholder='Search videos....'
            value={searchTerm}
            onChange={(e)=> setSearchTerm(e.target.value)}/>
            <button className='button-s' onClick={handleSearch}><img src={cwsearch} alt="cwsearch" className="search-img" /></button>

            {searchTerm && (
              <button onClick ={() =>{setSearchTerm("");
                setSearchQuery("");
              }}>X</button>
            )}
        </div>
        <div className='profile' onClick={toggleDropdown}>
          <span>{username}</span>
          <img src={profile} alt="profile" className='profile-pic' />
          {dropdownOpen && (
            <div className='dropdown-menu'>
              <div className='dropdown-item'>Settings</div>
              <div className='dropdown-item'>Logout</div>
              </div>
          )}
        </div>
      </header>

      <div className='main-content'>
        <aside className='sidebar'>
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`menu-item ${activeMenu === item.name ? "active" : ""}`}
              onClick={() => setActiveMenu(item.name)}
            >
              {item.icon && <img src={item.icon} alt={item.name} className="menu-icon" /> }
              {item.name}
            </div>
          ))}
        </aside>

        <div className="video-grid">
          {allVideos[activeMenu].length > 0 ? (
            allVideos[activeMenu]
            .filter((video)=>
            video.title.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((video) => (
              <div key={video.id} className="video-card" onClick={() => navigate(`/watch/${video.id}`,{state: {video, allVideos: allVideos[activeMenu],}})}
              style={{cursor: "pointer"}}>
                <iframe
                  src={video.url}
                  title={video.title}
                  allowFullScreen
                  className="video-frame"
                ></iframe>
                <h4>{video.title}</h4>
              </div>
            ))
          ) : (
            <h2 style={{ color: "#fff", padding: "20px" }}>
              No videos available for {activeMenu}
            </h2>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
