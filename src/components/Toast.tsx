interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto z-50 px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg text-center sm:text-right shadow-lg transition-opacity duration-state-change"
    >
      {message}
    </div>
  );
}
