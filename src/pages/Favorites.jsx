import { useContext, useState } from 'react';
import { FavoriteContext } from "../Context/FavoriteContext";
import "../css/Favorite.css"

function Favorites({ input = '' }) {
  const { favorites, removeFromFavs } = useContext(FavoriteContext);

  const [showDetails, setShowDetails] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(null)

  return (
    <div className="favorites-page">
      <p className="favorites-title">Favorites Page</p>
        {favorites.length === 0 ? (
            <div className='no-favorite-card'>
              <p className="no-favorites">No favorites added yet.</p>
            </div>
        ) : (
            <div className="favorites-container">
                {favorites.map((item, index) => (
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
            <>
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
                <button className="remove" onClick={() => removeFromFavs(item.url)}>🗑️</button>
            </>
        </div>
                ))}
            </div>
        )}
    </div>
  )
}

export default Favorites