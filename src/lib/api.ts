import type { ProcessResponse } from "@/types/api";

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? "http://localhost:8000";

export async function processAudio(file: File | Blob): Promise<ProcessResponse> {
  const form = new FormData();
  const filename = file instanceof File ? file.name : "recording.webm";
  form.append("audio", file, filename);

  const res = await fetch(`${API_URL}/process`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({})) as { detail?: string };
    throw new Error(err.detail ?? `Error ${res.status}: ${res.statusText}`);
  }

  return res.json() as Promise<ProcessResponse>;
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/health`, { signal: AbortSignal.timeout(5000) });
    return res.ok;
  } catch {
    return false;
  }
}
