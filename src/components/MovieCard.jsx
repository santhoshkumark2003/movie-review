import React from "react";
import { Link } from "react-router-dom";
import { useMovieContext } from "../context/MovieContext";

const MovieCard = ({ movie }) => {
  const { ratings, handleRating } = useMovieContext();
  const rating = ratings[movie.imdbID] || 0;
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="bg-indigo-400 shadow-md rounded p-2">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300"
        }
        alt={movie.Title}
        className="rounded mb-2 w-full h-72 object-cover"
      />
      <h2 className="font-bold text-center">{movie.Title}</h2>
      <p className="text-sm text-center text-gray-600">{movie.Year}</p>

      <div className="flex justify-center gap-1 mt-2">
        {stars.map((star) => (
          <button
            key={star}
            onClick={() => handleRating(movie.imdbID, star)}
            className="text-yellow-400 text-xl focus:outline-none"
          >
            {star <= rating ? "★" : "☆"}
          </button>
        ))}
      </div>

      <Link
        to={`/movie/${movie.imdbID}`}
        className="block mt-2 text-center text-blue-900 hover:underline"
      >
        View Details
      </Link>
    </div>
  );
};

export default MovieCard;
