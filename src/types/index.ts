// Mirrors the backend types — keep in sync with imdb-sentiment-backend

export interface CastMember {
  name: string;
  role: "actor" | "director" | "writer";
}

export interface Rating {
  source: string;
  value: string;
}

export interface MovieData {
  imdbId: string;
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string[];
  director: string;
  cast: CastMember[];
  plot: string;
  language: string;
  country: string;
  awards: string;
  poster: string;
  ratings: Rating[];
  imdbRating: string;
  imdbVotes: string;
  metascore: string;
}

export interface SentimentAnalysis {
  summary: string;
  keyThemes: string[];
  audienceReception: string;
  sentimentScore: number;
  classification: "positive" | "mixed" | "negative";
  pros: string[];
  cons: string[];
}

export interface MovieAnalysisResponse {
  movie: MovieData;
  sentiment: SentimentAnalysis;
}

export interface ApiErrorResponse {
  error: string;
  message: string;
}

export type FetchStatus = "idle" | "loading" | "success" | "error";