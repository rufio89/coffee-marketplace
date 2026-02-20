import { cn } from '../lib/utils';

interface FlavorNotesProps {
  notes: string[];
  className?: string;
}

export function FlavorNotes({ notes, className }: FlavorNotesProps) {
  return (
    <div className={cn('flex flex-wrap gap-1.5', className)}>
      {notes.map((note) => (
        <span
          key={note}
          className="rounded-full bg-coffee-100 px-2 py-0.5 text-xs text-coffee-600"
        >
          {note}
        </span>
      ))}
    </div>
  );
}
