import axios from "axios";

const API_KEY = "YOUR_API_KEY";

export const fetchMovies = (search) =>
  axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`);

export const fetchMovieDetails = (id) =>
  axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`);
