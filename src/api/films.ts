import axios from "axios";
import type { Film } from "../types/films";

const API_URL = import.meta.env.VITE_FILMS_API_URL;

export async function getFilms(page: number, search: string): Promise<Film[]> {
  try {
    if (search) {
      const response = await axios.get<{ Search: Film[] }>(
        `${API_URL}&s=${search}&page=${page}`
      );
      return response.data.Search || [];
    } else {
      const movieTitles = ["Inception", "The Dark Knight", "Interstellar"];
      const promises = movieTitles.map((title) =>
        axios.get<{ Search: Film[] }>(`${API_URL}&s=${title}&page=${page}`)
      );
      const responses = await Promise.all(promises);
      const allFilms = responses.flatMap((res) => res.data.Search || []);
      return allFilms;
    }
  } catch (error) {
    console.error("Error fetching films:", error);
    throw error;
  }
}
export async function getFilm(id: string) {
  try {
    const response = await fetch(`${API_URL}&i=${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Ошибка при получении фильма:", error);
    throw error;
  }
}
