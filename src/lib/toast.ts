// Toasts load the sonner library on first use, so it stays out of the entry bundle every page downloads.
// (The Toaster that displays them is lazy too; see App.tsx.)
type Options = { description?: string }

export const toast = {
  success: (message: string, options?: Options) =>
    void import('sonner').then(({ toast }) => toast.success(message, options)),
  info: (message: string, options?: Options) => void import('sonner').then(({ toast }) => toast.info(message, options)),
  error: (message: string, options?: Options) =>
    void import('sonner').then(({ toast }) => toast.error(message, options)),
}
