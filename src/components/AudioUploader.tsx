import { FileAudio, Upload, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatBytes } from "@/lib/utils";

const ACCEPTED_TYPES = [
  "audio/wav",
  "audio/mpeg",
  "audio/flac",
  "audio/mp4",
  "video/mp4",
  "audio/x-m4a",
  "audio/webm",
];
const ACCEPTED_EXT = ".wav,.mp3,.flac,.mp4,.m4a";

interface AudioUploaderProps {
  file: File | null;
  onChange: (file: File | null) => void;
  disabled?: boolean;
}

export function AudioUploader({ file, onChange, disabled }: AudioUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (f: File) => {
      if (ACCEPTED_TYPES.includes(f.type) || f.name.match(/\.(wav|mp3|flac|mp4|m4a|webm)$/i)) {
        onChange(f);
      }
    },
    [onChange]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const dropped = e.dataTransfer.files[0];
      if (dropped) handleFile(dropped);
    },
    [handleFile]
  );

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
    // Resetear el input para que onChange vuelva a dispararse si se selecciona el mismo archivo
    e.target.value = "";
  };

  if (file) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 px-4 py-3">
        <FileAudio className="h-8 w-8 shrink-0 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{file.name}</p>
          <p className="text-xs text-muted-foreground">{formatBytes(file.size)}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0"
          onClick={() => onChange(null)}
          disabled={disabled}
          aria-label="Quitar archivo"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => !disabled && inputRef.current?.click()}
      onKeyDown={(e) => e.key === "Enter" && !disabled && inputRef.current?.click()}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      aria-label="Zona de carga de audio"
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-10 transition-colors",
        isDragging
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/50 hover:bg-muted/30",
        disabled && "cursor-not-allowed opacity-50"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
        <Upload className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium">
          {isDragging ? "Soltá el archivo aquí" : "Arrastrá un archivo o hacé clic"}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Formatos soportados:
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-1">
          {[".wav", ".mp3", ".flac", ".mp4"].map((ext) => (
            <Badge key={ext} variant="muted">
              {ext}
            </Badge>
          ))}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXT}
        className="hidden"
        onChange={onInputChange}
        disabled={disabled}
        aria-hidden="true"
      />
    </div>
  );
}
