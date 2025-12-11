import axios from 'axios';
const API_URL = "https://nekos.best/api/v2";

export const loadAnime = async (category, amount) => {
    const fetchedImages = [];
    const fetchedData = [];
    // The API can be called multiple times or once depending on the endpoint; here we request one item per loop.
    for (let i = 0; i < amount; i++) {
        try {
            const response = await axios.get(`${API_URL}/${category}?amount=1`);
            const data = response.data;
            if (data?.results && data.results[0]) {
                fetchedImages.push(data.results[0].url);
                fetchedData.push(data.results[0]);
            }
        } catch (err) {
            console.error("Error fetching image:", err);
            throw err;
        }
    }
    return fetchedData;
};

export const searchAnimeByArtist = async (artist, type, category, amount) => {

    try {
        const response = await axios.get(`${API_URL}/search?query=${artist}&type=${type}&category=${category}&amount=${amount}`);
        const data = await response.data;
        return data.results;
    } catch (error) {   
        console.error("Error searching images by artist:", error);
        throw error;
    } finally {
        // any cleanup if needed
    }
};

export default { loadAnime, searchAnimeByArtist };

// const fetchedImages = [];
//         const fetchedData = [];
//         for (let i = 0; i < amount; i++) {
//             try {
//                 setLoading(true)
//                 const response = await axios.get(`${API_URL}/${input}?amount=${amount}`);
//                 const data = await response.data;
//                 fetchedImages.push(data.results[0].url);
                
//                 fetchedData.push(data.results[0]);
//                 setData(fetchedData);
//                 setShowDetails(false);
//                 setError(null);
//             } catch (err) {
//                 console.log("Error fetching image:", err);
//                 setError(err?.message || String(err));
//             } finally {
//                 setLoading(false);
//             }
//         }
//         // setData(previous => [...previous, ...fetchedData]);
//         setData(fetchedData);

// const fetchedImages = [];
//         const fetchedData = [];
//         try {
//             setLoading(true);   
//             // fix query param name and collect results into an array
//             const response = await axios.get(`${API_URL}/search?query=${artist}&type=${type}&category=${input}&amount=${amount}`);
//             const data = await response.data;
//             if (data.results && data.results.length) {
//                 data.results.forEach(r => {
//                     fetchedImages.push(r.url);
//                     fetchedData.push(r);
//                 });
//             }
//             setShowDetails(false);
//             setError(null);
//         } catch (err) {
//             console.log("Error fetching images by artist:", err);
//             setError(err?.message || String(err));
//         } finally {
//             setLoading(false);
//         }
//         setData(previous => [...previous, ...fetchedData]);
//         console.log(data);