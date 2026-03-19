export interface TranscriptResponse {
  transcript: string;
}

export interface SummaryResponse {
  summary: string;
}

export interface ProcessResponse {
  transcript: string;
  summary: string;
}

export interface ApiError {
  detail: string;
}
