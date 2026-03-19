import { useCallback, useRef, useState } from "react";
import { processAudio } from "@/lib/api";
import type { ProcessResponse } from "@/types/api";

export type ProcessStatus = "idle" | "processing" | "done" | "error";

const STATUS_MESSAGES: Record<string, string> = {
  transcribing: "Transcribiendo audio...",
  summarizing: "Generando resumen...",
};

export interface UseProcessAudioReturn {
  status: ProcessStatus;
  statusMessage: string;
  result: ProcessResponse | null;
  error: string | null;
  process: (file: File | Blob) => Promise<void>;
  reset: () => void;
}

export function useProcessAudio(): UseProcessAudioReturn {
  const [status, setStatus] = useState<ProcessStatus>("idle");
  const [statusMessage, setStatusMessage] = useState(STATUS_MESSAGES.transcribing);
  const [result, setResult] = useState<ProcessResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const process = useCallback(async (file: File | Blob) => {
    setStatus("processing");
    setStatusMessage(STATUS_MESSAGES.transcribing);
    setError(null);
    setResult(null);

    // Mostrar "Resumiendo..." después de 4s para dar feedback mientras la API trabaja
    timerRef.current = setTimeout(() => {
      setStatusMessage(STATUS_MESSAGES.summarizing);
    }, 4000);

    try {
      const data = await processAudio(file);
      if (timerRef.current) clearTimeout(timerRef.current);
      setResult(data);
      setStatus("done");
    } catch (err) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setError(err instanceof Error ? err.message : "Error desconocido");
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStatus("idle");
    setStatusMessage(STATUS_MESSAGES.transcribing);
    setResult(null);
    setError(null);
  }, []);

  return { status, statusMessage, result, error, process, reset };
}
