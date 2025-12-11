import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);
    // const [loading, setLoading] = useState(true);
    useEffect(() => {
        const storedFavorites = localStorage.getItem("favorites");
        if (storedFavorites) {
            setFavorites(JSON.parse(storedFavorites));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (anime) => {
        setFavorites((prevFavorites) => [...prevFavorites, anime]);
        toast.success("Added to favorites!");
    };  
    
    const removeFromFavs = (animeUrl) => {
        setFavorites((prevFavorites) =>
            prevFavorites.filter((fav) => fav.url !== animeUrl)
        );
        toast.error("Removed from favorites!");
    };

    const isFavorite = (animeUrl) => {
        return favorites.some((fav) => fav.url === animeUrl);
    };

    return (
        <FavoriteContext.Provider
            value={{ favorites, addToFavorites, removeFromFavs, isFavorite }}
        >
            {children}
        </FavoriteContext.Provider>
    );
};
