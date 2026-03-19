import { Sparkles } from "lucide-react";
import { useState } from "react";
import { AudioInput } from "@/components/AudioInput";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ErrorState, ProcessingState } from "@/components/ProcessingState";
import { ResultCard } from "@/components/ResultCard";
import { Button } from "@/components/ui/button";
import { useProcessAudio } from "@/hooks/useProcessAudio";
import { useTheme } from "@/hooks/useTheme";

export default function App() {
  const { isDark, toggle } = useTheme();
  const { status, statusMessage, result, error, process, reset } = useProcessAudio();
  const [audio, setAudio] = useState<File | Blob | null>(null);

  const isProcessing = status === "processing";
  const isDone = status === "done";

  const handleProcess = () => {
    if (audio) void process(audio);
  };

  const handleReset = () => {
    reset();
    setAudio(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header isDark={isDark} onToggleTheme={toggle} />

      <main className="mx-auto max-w-2xl px-4 py-8 space-y-6">

        {/* ── Sección de entrada ───────────────────────────────────────────── */}
        {!isDone && (
          <section className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">
                Transcribí y resumí tu audio
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Subí un archivo o grabá directamente. La transcripción se
                realiza en español.
              </p>
            </div>

            <AudioInput
              onAudioReady={setAudio}
              disabled={isProcessing}
            />

            {/* Botón de procesar */}
            {!isProcessing && (
              <Button
                onClick={handleProcess}
                disabled={!audio}
                size="lg"
                className="w-full gap-2"
              >
                <Sparkles className="h-4 w-4" />
                Transcribir y resumir
              </Button>
            )}
          </section>
        )}

        {/* ── Estado de procesamiento ──────────────────────────────────────── */}
        {isProcessing && (
          <ProcessingState message={statusMessage} />
        )}

        {/* ── Estado de error ──────────────────────────────────────────────── */}
        {status === "error" && error && (
          <ErrorState message={error} onRetry={handleReset} />
        )}

        {/* ── Resultados ───────────────────────────────────────────────────── */}
        {isDone && result && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Resultados</h2>
              <Button variant="outline" size="sm" onClick={handleReset}>
                Procesar otro audio
              </Button>
            </div>

            {result.transcript ? (
              <ResultCard
                title="Transcripción"
                content={result.transcript}
                filename="transcripcion.txt"
              />
            ) : (
              <p className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
                No se detectó voz en el audio.
              </p>
            )}

            {result.summary && (
              <ResultCard
                title="Resumen"
                content={result.summary}
                filename="resumen.txt"
              />
            )}
          </section>
        )}

      </main>

      <Footer />
    </div>
  );
}
