import { useStore } from '../context/StoreContext';

export function ToastNotice() {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 border border-black/15 bg-brand-ink px-5 py-3 text-xs font-medium tracking-[0.04em] text-white shadow-lg"
    >
      {toastMessage}
    </div>
  );
}
