import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { baseUrl } from "../../Utils/baseUrl";
import ReactJkMusicPlayer from "react-jinke-music-player";
import "react-jinke-music-player/assets/index.css";


const Playlist = () => {
    //get sound voice
    const [audioList, setAudioList] = useState([]);
    let { _id } = useParams();

    useEffect(() => {
        axios
            .get(`${baseUrl}/records/${_id}`)
            .then((res) => setAudioList(res.data.records))
            .catch((err) => console.error(err));
    }, []);

    return (
        <section className="container">
            <div className="row my-4">{
                audioList.map((audio) => {
                    return <div className="col-sm-12 my-3" key={audio._id}>
                        <div className="d-flex justify-content-between align-items-center shadow-lg bg-white p-3 rounded-2">
                            <div>
                                <h5 className="fw-bolder text-dark">{audio.name}</h5>
                                <p className="text-secondary">{audio.singer}</p>
                            </div>
                            <div>
                                <i className="fa-regular fa-heart fs-4 text-secondary"></i>
                            </div>
                        </div>
                    </div>
                })

            }

            </div>

            <ReactJkMusicPlayer audioLists={audioList} />
        </section>
    )
}

export default Playlist
