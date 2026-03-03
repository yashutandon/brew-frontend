import { MovieAnalysisResponse, ApiErrorResponse } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Fetches full movie analysis (details + AI sentiment) from the backend.
 * Throws ApiError for any non-2xx response.
 */
export async function fetchMovieAnalysis(
  imdbId: string
): Promise<MovieAnalysisResponse> {
  const response = await fetch(`${API_URL}/movie/${encodeURIComponent(imdbId)}`);

  if (!response.ok) {
    const body: ApiErrorResponse = await response.json().catch(() => ({
      error: "UNKNOWN",
      message: "An unexpected error occurred.",
    }));
    throw new ApiError(body.error, body.message, response.status);
  }

  return response.json() as Promise<MovieAnalysisResponse>;
}