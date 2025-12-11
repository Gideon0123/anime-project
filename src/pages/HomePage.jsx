// import axios from "axios"   
const API_URL = "https://nekos.best/api/v2";
// import AnimeApi from "./AnimeApi";
import { useContext, useState, useEffect } from "react";
import axios from "axios";
import AnimeCardSkeleton from "../Components/Skeleton";
import { loadAnime, searchAnimeByArtist } from "../AnimeApi";
import { FavoriteContext } from "../Context/FavoriteContext";
import { categories } from "../Utils/Categories";
import AnimeCard from "../Components/AnimeCard";
import "../css/HomePage.css"
import { toast } from "react-toastify";

function HomePage() {
    const {isFavorite, addToFavorites, removeFromFavs} = useContext(FavoriteContext);
    

    const [type, setType] = useState(1);                                 
    const [artist, setArtist] = useState("");
    const [input, setInput] = useState("husbando");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [amount, setAmount] = useState(1);
    const [data, setData] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [showDetails, setShowDetails] = useState(false);
    const [randomAnime, setRandomAnime] = useState([]);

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

    const generateImages = async () => {
        try {
            setLoading(true);
            const fetchedData = await loadAnime(input, amount);
            setData(previous => [...fetchedData, ...previous]);
            setError(null);
        } catch (err) {
            console.log("Error generating images:", err);
            setError(err?.message || String(err));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRandomAnime();
    }, []);

   
    const searchByArtist = async () => {
        if (!artist.trim()) {
                toast.info("please enter a valid input")
                console.log("notin")
                return;
            }

        try {  
            setLoading(true);
            const fetchedData = await searchAnimeByArtist(artist, type, input, amount);
            setData(fetchedData);
            setError(null);
        } catch (err) {
            console.log("Error searching images by artist:", err);
            setError("couldn't find Anime/GIF");
        } finally {
            setLoading(false);
        }
    }

    function onFavoriteClick(item) {
        // prefer explicit item passed from the caller, otherwise fall back to selectedIndex in state
        const url = item?.url ?? (selectedIndex !== null ? data[selectedIndex]?.url : null);
        if (!url) return;

        if (isFavorite(url)) {
            removeFromFavs(url);
        } else {
            // add the item object if available otherwise add the selected item from data
            addToFavorites(item ?? data[selectedIndex]);
        }
    }

    function favorite(item) {
        // determine url from passed item or selected index
        const url = item?.url ?? (selectedIndex !== null ? data[selectedIndex]?.url : null);
        return !!url && isFavorite(url);
    }
    
    

    if (loading) {
        return (
            <div className="loading-container">
                {Array(amount).fill(0).map((_, index) => (
                    <AnimeCardSkeleton key={index} />
                ))}
            </div>
        );
    }


  return (
    <div className="home-page">
        <input className="input" type="text" placeholder='search by artist' onChange={(e) => setArtist(e.target.value)} value={artist} />
        <button 
            className="search-button" 
            onClick={searchByArtist} 
        >search</button>

        <select className="type-select" onChange={(e) => setType(Number(e.target.value))} value={type}>
            <option value={1}>image</option>
            <option value={2}>GIF</option>
        </select>
        
        <div className="controls-container">
            <p>select a category</p>
            
            <select className="category-select" onChange={(e) => setInput(e.target.value)} value={input}>
                <option value="husbando">Husbando</option>
                <option value="kitsune">Kitsune</option>
                <option value="neko">Neko</option>
                <option value="waifu">Waifu</option>
                <option value="angry">Angry</option>
                <option value="baka">Baka</option>
                <option value="bite">Bite</option>
                <option value="blush">Blush</option>
                <option value="bored">Bored</option>
                <option value="cry">Cry</option>
                <option value="cuddle">Cuddle</option>
                <option value="dance">Dance</option>
                <option value="facepalm">Facepalm</option>
                <option value="feed">Feed</option>
                <option value="handhold">Handhold</option>
                <option value="handshake">Handshake</option>
                <option value="happy">Happy</option>
                <option value="highfive">Highfive</option>
                <option value="hug">Hug</option>
                <option value="kick">Kick</option>
                <option value="kiss">Kiss</option>
                <option value="laugh">Laugh</option>
                <option value="lurk">Lurk</option>
                <option value="nod">Nod</option>
                <option value="nom">Nom</option>
                <option value="nope">Nope</option>
                <option value="pat">Pat</option>
                <option value="peck">Peck</option>
                <option value="poke">Poke</option>
                <option value="pout">Pout</option>
                <option value="punch">Punch</option>
                <option value="run">Run</option>
                <option value="shoot">Shoot</option>
                <option value="shrug">Shrug</option>
                <option value="slap">Slap</option>
                <option value="sleep">Sleep</option>
                <option value="smile">Smile</option>
                <option value="smug">Smug</option>
                <option value="stare">Stare</option>
                <option value="think">Think</option>
                <option value="thumbsup">Thumbs Up</option>
                <option value="tickle">Tickle</option>
                <option value="wave">Wave</option>
                <option value="wink">Wink</option>
                <option value="yawn">Yawn</option>
                <option value="yeet">Yeet</option>
            </select>

            <div className="selection-display">
                <p>you selected: <span>{input}</span></p>
            </div>  

            <div className="amount-label">
                <p>select amount of images/GIF</p>
            </div>
            <select className="amount-select" onChange={(e) => setAmount(Number(e.target.value))} value={amount}>
                <option value={1}>1</option>
                <option defaultValue={2} value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
                <option value={5}>5</option>
                <option value={6}>6</option>
                <option value={7}>7</option>
                <option value={8}>8</option>
                <option value={9}>9</option>
                <option value={10}>10</option>
                <option value={11}>11</option>
                <option value={12}>12</option>
                <option value={13}>13</option>
                <option value={14}>14</option>
                <option value={15}>15</option>
                <option value={16}>16</option>
                <option value={17}>17</option>
                <option value={18}>18</option>
                <option value={19}>19</option>
                <option value={20}>20</option>
            </select>
            <button className="generate-button" onClick={generateImages}>Generate {amount} Images</button>
        </div>
        {error ? (
            // <p style={{ color: 'red' }}>Error: {String(error)}</p>
            <div className="error-box">
                <p className="error-text">{error}</p>
            </div>
        ) : data.length === 0 ? (
            <div className="anime-card-container">
                {randomAnime.map((item, index) => (
                    <div key={item.url} className="anime-card">
                        <div className={`img-container ${showDetails ? `dimmed` : ``}`}>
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
        ) : (
            <div className="images-container">
                <AnimeCard 
                    data={data} 
                    input={input}
                    onFavoriteClick={onFavoriteClick}
                    favorite={favorite}
                />
            </div> 
        )}
    </div>
  )
}

export default HomePage
