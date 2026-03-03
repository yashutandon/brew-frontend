import { useState, useCallback } from "react";
import { fetchMovieAnalysis, ApiError } from "@/lib/api";
import { MovieAnalysisResponse, FetchStatus } from "@/types";

interface UseMovieSearchReturn {
  data: MovieAnalysisResponse | null;
  status: FetchStatus;
  errorMessage: string | null;
  search: (imdbId: string) => Promise<void>;
  reset: () => void;
}

/**
 * Custom hook that manages movie search state and API calls
 */
export function useMovieSearch(): UseMovieSearchReturn {
  const [data, setData] = useState<MovieAnalysisResponse | null>(null);
  const [status, setStatus] = useState<FetchStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const search = useCallback(async (imdbId: string) => {
    const trimmed = imdbId.trim();

    // Client-side format validation before hitting the API
    if (!trimmed) {
      setErrorMessage("Please enter an IMDb ID.");
      setStatus("error");
      return;
    }

    if (!/^tt\d{7,8}$/.test(trimmed)) {
      setErrorMessage(
        "Invalid format. IMDb IDs look like: tt0133093 (tt + 7–8 digits)"
      );
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage(null);
    setData(null);

    try {
      const result = await fetchMovieAnalysis(trimmed);
      setData(result);
      setStatus("success");
    } catch (err) {
      if (err instanceof ApiError) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage("Could not connect to the server. Please try again.");
      }
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  return { data, status, errorMessage, search, reset };
}