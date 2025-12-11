import AnimeApi from "../AnimeApi";
import { useState, useEffect } from "react";
import axios from "axios";
const API_URL = "https://nekos.best/api/v2";
import { categories } from "./Categories";
import "../css/HomePage.css"

function RandomAnime() {

    // const [type, setType] = useState(1);                                 
    // const [artist, setArtist] = useState("");
    const [input, _setInput] = useState("husbando");
    const [loading, setLoading] = useState(false);
    const [_error, setError] = useState(null);
    const [amount, _setAmount] = useState(1);
    // const [data, setData] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [showDetails, setShowDetails] = useState(false);
    const [randomAnime, setRandomAnime] = useState([]);
    // const [expectedAmount, setExpectedAmount] = useState(0);

    // favorites state persisted to localStorage
    const [favorites, setFavorites] = useState(() => {
        try {
            const raw = localStorage.getItem("favorites");
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    // helper to check if an item is favorited
    const favorite = (item) => {
        if (!item) return false;
        return favorites.some(f => f.url === item.url);
    };

    // toggle favorite and persist to localStorage
    const onFavoriteClick = (item) => {
        if (!item) return;
        setFavorites(prev => {
            const exists = prev.some(f => f.url === item.url);
            const next = exists ? prev.filter(f => f.url !== item.url) : [...prev, item];
            try {
                localStorage.setItem("favorites", JSON.stringify(next));
            } catch {
                // do nothing
            }
            return next;
        });
    };

    const fetchRandomAnime = async () => {
        try {
            setLoading(true);
            const randomCategories = categories.sort(() => Math.random() - 0.5).slice(0, 12);

            const results = [];

            for (let category of randomCategories) {
                const fetchedData = await axios.get(`${API_URL}/${category}?amount=1`);
                results.push(fetchedData.data.results[0]);
            }
            setRandomAnime(results);
        } catch (err) {
            console.log("Error fetching random anime:", err);
            setError(err?.message || String(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRandomAnime();
    }, []);

    if (loading) {
        return (
            <div className="loading-container">
                {Array.from({ length: amount }).map((_, index) => (
                    <AnimeCardSkeleton key={index} />
                ))}
            </div>
        );
    }

  return (
    <div className="anime-card-container">
      {randomAnime.map((item, index) => (
        <div key={item.url} className="anime-card">
            <img src={item.url} alt={`Generated ${index}`}  />
            <div>
                {showDetails && selectedIndex === index ? (
                    <div className="details">
                        <div className='artist-name'>
                        <p className='artist'><b>Artist:</b> {(input === 'husbando' || input === 'neko' || input === 'waifu') ? item.artist_name : item.anime_name}</p>
                        </div>
                        {item.artist_name ? 
                        <div className='artist-info'>
                            <p className='artist-page'><b>Artist page:</b> <a href={item.artist_href} target="_blank" rel="noopener noreferrer">{item.artist_href}</a></p>
                            <p className='image-source'><b>image/GIF source:</b> <a href={item.source_url} target="_blank" rel="noopener noreferrer">{item.source_url}</a></p>
                        </div> : 
                        <div className='anime-info'>
                            <p className='anime-source'><b>Anime Source:</b> <a href={item.url} target="_blank" rel="noopener noreferrer">{item.url}</a></p>
                        </div>}
                        
                    </div>
                ) : null}
            </div>
            <div>
                <button className='show-details' onClick={() => {
                    if (selectedIndex === index) {
                        setShowDetails(prev => !prev)
                    } else {
                        setSelectedIndex(index); 
                        setShowDetails(true);
                    }
                    // {selectedIndex === index ? setShowDetails(prev => !prev) : setSelectedIndex(index); 
                    // setShowDetails(true);
                    // }
                }}>{showDetails && selectedIndex === index ? `Hide detail` : `Show detail`}</button>
                <button className={favorite(item) ? 'favorite-button remove' : 'favorite-button'} onClick={() => onFavoriteClick(item)}>♥</button>
            </div>
        </div>
    ))}
    </div>
  )
}

export default RandomAnime
