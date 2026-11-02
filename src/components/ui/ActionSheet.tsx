import type { ReactNode } from 'react';

interface ActionSheetProps {
  open: boolean;
  title: string;
  description?: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

export default function ActionSheet({ open, title, description, onClose, children }: ActionSheetProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm animate-fade-in"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full max-w-md animate-sheet-up rounded-t-3xl border-t border-slate-700 bg-slate-900 px-6 pb-8 pt-4 shadow-2xl"
      >
        <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-slate-700" />
        <h3 className="text-lg font-semibold text-slate-50">{title}</h3>
        {description && <div className="mt-2 text-sm leading-relaxed text-slate-300">{description}</div>}
        <div className="mt-6 flex flex-col gap-3">{children}</div>
      </div>
    </div>
  );
}
