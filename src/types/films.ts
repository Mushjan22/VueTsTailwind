export interface Film {
  imdbID: number;
  Poster: string;
  Title: string;
}
export interface PaginationProps {
  currentPage: number;
  currentSearch: string;
  pageChangeSearch: (page: number, title: string) => void;
}
export interface SearchProps {
  currentSearch: string;
  pageChangeSearch: (page: number, title: string) => void;
}
export interface ItemProps {
  id: string | number;
  src: string;
  title: string;
}
export interface CostumFilm {
  Title: string;
  Poster: string;
  Released: string;
  Runtime: string;
  Language: string;
  Director: string;
  Actors: string;
  Writer: string;
  Awards: string;
  Ratings: {
    Source: string;
    Value: string;
  }[];
}
