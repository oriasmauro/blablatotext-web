import { AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProcessingStateProps {
  message: string;
}

export function ProcessingState({ message }: ProcessingStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-muted/20 px-6 py-10">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      <p className="text-sm font-medium text-muted-foreground">{message}</p>
      <p className="text-xs text-muted-foreground">
        Esto puede tardar varios minutos la primera vez (carga de modelos)
      </p>
    </div>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-8">
      <AlertCircle className="h-8 w-8 text-destructive" />
      <div className="text-center">
        <p className="text-sm font-medium text-destructive">
          Error al procesar el audio
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{message}</p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Reintentar
      </Button>
    </div>
  );
}
