import { useEffect, useState } from "react";
import ReactJkMusicPlayer from "react-jinke-music-player";
import "react-jinke-music-player/assets/index.css";
import axios from "axios"; // استيراد Axios

const MusicPlayer = () => {
  const [audioList, setAudioList] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/songs")
      .then((res) => setAudioList(res.data))
      .catch((err) => console.error(err));
  }, []);

  return <ReactJkMusicPlayer audioLists={audioList} />;
};

export default MusicPlayer;
