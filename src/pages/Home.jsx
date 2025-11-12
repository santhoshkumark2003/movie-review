import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import { useMovieContext } from "../context/MovieContext";

const Home = () => {
  const {
    movies,
    query,
    setQuery,
    genre,
    setGenre,
    year,
    setYear,
    page,
    setPage,
    totalResults,
    hasSearched,
    loadMovies,
  } = useMovieContext();

  // Local inputs for debounce
  const [queryInput, setQueryInput] = useState(query);
  const [yearInput, setYearInput] = useState(year);

  // Load movies whenever filters/page change
  useEffect(() => {
    loadMovies();
  }, [query, genre, year, page]);

  // Sync local input with context
  useEffect(() => {
    setQuery(queryInput);
    setYear(yearInput);
  }, [queryInput, yearInput]);

  // Handlers
  const handleQueryChange = (e) => {
    setQueryInput(e.target.value);
    setGenre("");
    setYearInput("");
  };

  const handleGenreChange = (e) => {
    setGenre(e.target.value);
    setQueryInput("");
    setYearInput("");
  };

  const handleYearChange = (e) => {
    setYearInput(e.target.value);
    setQueryInput("");
    setGenre("");
  };

  return (
    <div className="p-6 pt-20">
      {/* Filters */}
      <div className="flex justify-center mb-4 gap-4 flex-wrap">
        {/* Search */}
        <input
          type="text"
          value={queryInput}
          onChange={handleQueryChange}
          placeholder="Search by Movie title..."
          className="border p-2 rounded w-1/2 min-w-[250px]"
        />

        {/* Genre */}
        <select
          value={genre}
          onChange={handleGenreChange}
          className="border p-2 rounded"
        >
          <option value="">All Genre</option>
          <option value="Action">Action</option>
          <option value="Adventure">Adventure</option>
          <option value="Animation">Animation</option>
          <option value="Comedy">Comedy</option>
          <option value="Crime">Crime</option>
          <option value="Drama">Drama</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Horror">Horror</option>
          <option value="Mystery">Mystery</option>
          <option value="Romance">Romance</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Thriller">Thriller</option>
        </select>

        {/* Year */}
        <input
          type="number"
          value={yearInput}
          onChange={handleYearChange}
          placeholder="Year"
          className="border p-2 rounded w-24"
        />
      </div>

      {/* Movies */}
      {!hasSearched ? (
        <p className="text-center text-gray-500 mt-10">
          Start typing a filter to see movies...
        </p>
      ) : movies.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
          <Pagination
            totalResults={totalResults}
            currentPage={page}
            onPageChange={setPage}
          />
        </>
      ) : (
        <p className="text-center text-gray-600 mt-8">No movies found.</p>
      )}
    </div>
  );
};

export default Home;
