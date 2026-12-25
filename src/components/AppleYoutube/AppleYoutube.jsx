
import { useState, useEffect } from "react"

function AppleYoutube() {
    // state to keep the data 
    const [youtubevideo, setyoutubevideo] = useState([]);
    // const vite-key =  AIzaSyA68CLxK8yx6hmTz_8FOVz3TOC41S4Y-DI 

    // send request with an empty dependency array [] so it runs only once on mount
    useEffect(() => {
        fetch("https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UCE_M8A5yxnLfW0KghEeajjw&maxResults=9&order=date&key=AIzaSyA68CLxK8yx6hmTz_8FOVz3TOC41S4Y-DI")
            .then((res) => res.json()) 
            .then((data) => {
                console.log(data);
                setyoutubevideo(data.items);
            })
            .catch((error) => {
                console.log("error video", error);
            });
    }, []);

    return (
        <>
            <h1>Latest Videos</h1>
            <div>
                {youtubevideo.map((singlevideo) => {
                    return (
                        <div>
                            <a href={`https://www.youtube.com/watch?v${singlevideo.id.videoId}`} key={singlevideo.id.videoId}>
                            <img src={singlevideo.snippet.thumbnails.high.url} alt="" />
                            <h1>{singlevideo.snippet.title}</h1>
                            <p>{singlevideo.snippet.description}</p>
                            </a>

                            
                        </div>
                    );
                    
                })}
            </div>
        </>
    );
}

export default AppleYoutube;
