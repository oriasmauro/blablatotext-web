import { Mic, MicOff, RotateCcw, Square } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAudioRecorder } from "@/hooks/useAudioRecorder";
import { formatBytes, formatDuration } from "@/lib/utils";

interface AudioRecorderProps {
  onRecordingReady: (blob: Blob | null) => void;
  disabled?: boolean;
}

export function AudioRecorder({ onRecordingReady, disabled }: AudioRecorderProps) {
  const { state, audioBlob, duration, error, start, stop, reset } = useAudioRecorder();

  const handleStop = () => {
    stop();
    // El blob estará disponible en el useEffect del hook tras el onstop
    // Lo propagamos via audioBlob en el siguiente render
  };

  const handleReset = () => {
    reset();
    onRecordingReady(null);
  };

  // Propagar el blob cuando esté listo
  if (state === "stopped" && audioBlob) {
    onRecordingReady(audioBlob);
  }

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-destructive/50 bg-destructive/5 px-6 py-8">
        <MicOff className="h-10 w-10 text-destructive" />
        <p className="text-center text-sm text-destructive">{error}</p>
        <Button variant="outline" size="sm" onClick={handleReset}>
          Reintentar
        </Button>
      </div>
    );
  }

  if (state === "stopped" && audioBlob) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-muted/30 px-6 py-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
          <Mic className="h-6 w-6 text-primary" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium">Grabación lista</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {formatDuration(duration)} · {formatBytes(audioBlob.size)}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          disabled={disabled}
          className="gap-2"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Grabar de nuevo
        </Button>
      </div>
    );
  }

  if (state === "recording") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-8">
        <div className="relative flex h-16 w-16 items-center justify-center">
          <div className="recording-dot absolute h-16 w-16 rounded-full bg-destructive/20" />
          <div className="recording-dot absolute h-12 w-12 rounded-full bg-destructive/30" style={{ animationDelay: "0.2s" }} />
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive">
            <Mic className="h-4 w-4 text-white" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="default" className="bg-destructive text-white">
            REC
          </Badge>
          <span className="font-mono text-sm tabular-nums">
            {formatDuration(duration)}
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleStop}
          className="gap-2 border-destructive/50 hover:bg-destructive/10"
        >
          <Square className="h-3.5 w-3.5 fill-current text-destructive" />
          Detener grabación
        </Button>
      </div>
    );
  }

  // state === 'idle'
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border-2 border-dashed border-border px-6 py-10">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <Mic className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium">Grabá directamente desde el micrófono</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Se pedirá permiso para acceder al micrófono
        </p>
      </div>
      <Button onClick={start} disabled={disabled} className="gap-2">
        <Mic className="h-4 w-4" />
        Iniciar grabación
      </Button>
    </div>
  );
}
