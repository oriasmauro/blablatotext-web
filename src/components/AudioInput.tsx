import { Mic, Upload } from "lucide-react";
import { useState } from "react";
import { AudioRecorder } from "./AudioRecorder";
import { AudioUploader } from "./AudioUploader";
import { cn } from "@/lib/utils";

type Source = "upload" | "record";

interface AudioInputProps {
  onAudioReady: (audio: File | Blob | null) => void;
  disabled?: boolean;
}

export function AudioInput({ onAudioReady, disabled }: AudioInputProps) {
  const [source, setSource] = useState<Source>("upload");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleSourceChange = (newSource: Source) => {
    setSource(newSource);
    // Limpiar la selección al cambiar de tab
    setUploadedFile(null);
    onAudioReady(null);
  };

  const handleFileChange = (file: File | null) => {
    setUploadedFile(file);
    onAudioReady(file);
  };

  const handleRecordingReady = (blob: Blob | null) => {
    onAudioReady(blob);
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex rounded-lg border border-border p-1 bg-muted/40">
        {(["upload", "record"] as Source[]).map((s) => (
          <button
            key={s}
            onClick={() => handleSourceChange(s)}
            disabled={disabled}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              source === s
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {s === "upload" ? (
              <>
                <Upload className="h-4 w-4" />
                Subir archivo
              </>
            ) : (
              <>
                <Mic className="h-4 w-4" />
                Grabar audio
              </>
            )}
          </button>
        ))}
      </div>

      {/* Panel activo */}
      {source === "upload" ? (
        <AudioUploader
          file={uploadedFile}
          onChange={handleFileChange}
          disabled={disabled}
        />
      ) : (
        <AudioRecorder
          onRecordingReady={handleRecordingReady}
          disabled={disabled}
        />
      )}
    </div>
  );
}
