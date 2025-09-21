"use client";

import { useToast } from "./toast";

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed top-5 right-5 flex flex-col gap-2 z-50">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`bg-white shadow-lg border p-4 rounded-md w-80 max-w-xs animate-fadeIn`}
        >
          <div className="flex justify-between items-start">
            <div>
              {t.title && <div className="font-bold">{t.title}</div>}
              {t.description && <div className="text-sm">{t.description}</div>}
            </div>
            <button
              className="ml-2 text-gray-500 hover:text-gray-700"
              onClick={() => dismiss(t.id)}
            >
              ✕
            </button>
          </div>
          {t.action && <div className="mt-2">{t.action}</div>}
        </div>
      ))}
    </div>
  );
}
