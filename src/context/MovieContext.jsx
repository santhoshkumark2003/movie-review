import { createContext, useContext, useState } from "react";

const OMDB_API_KEY = "ee7e695a";
const API_URL = "https://www.omdbapi.com/";

// Fetch multiple movies
export const fetchMovies = async (url) => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return { Response: "False", Error: "Network error" };
  }
};

// Fetch single movie details
export const fetchMovieDetails = async (id) => {
  try {
    const res = await fetch(`${API_URL}?i=${id}&apikey=${OMDB_API_KEY}`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [ratings, setRatings] = useState({});

  const handleRating = (id, value) => {
    setRatings((prev) => ({ ...prev, [id]: value }));
  };

  // Main loader logic
  const loadMovies = async () => {
    let url = `${API_URL}?apikey=${OMDB_API_KEY}&page=${page}`;

    // Priority → query > genre > year > default
    if (query.trim()) {
      url += `&s=${encodeURIComponent(query)}`;
    } else if (genre.trim()) {
      url += `&s=${encodeURIComponent(genre)}`;
    } else if (year.trim()) {
      url += `&s=movie&y=${encodeURIComponent(year)}`;
    } else {
      url += `&s=movie`; // default load only movies
    }

    console.log("Fetching:", url);

    try {
      const data = await fetchMovies(url);

      if (data.Response === "True") {
        setMovies(data.Search);
        setTotalResults(Number(data.totalResults));
        setHasSearched(true);
      } else {
        setMovies([]);
        setTotalResults(0);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      alert("Error fetching movies!");
    }
  };

  return (
    <MovieContext.Provider
      value={{
        movies,
        setMovies,
        query,
        setQuery,
        genre,
        setGenre,
        ratings,
        handleRating,
        year,
        setYear,
        page,
        setPage,
        totalResults,
        setTotalResults,
        hasSearched,
        setHasSearched,
        loadMovies,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => useContext(MovieContext);
