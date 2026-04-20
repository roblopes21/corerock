"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-[#0b0b0c] px-6 py-16 text-[#f8f7f3]">
        <h1 className="text-xl font-semibold">Algo impediu o carregamento</h1>
        <p className="mt-3 max-w-lg text-sm text-[#d7d3cb]">
          {error.message || "Erro inesperado ao renderizar a página."}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-6 rounded-xl border border-white/20 px-4 py-2 text-sm font-medium hover:bg-white/5"
        >
          Tentar novamente
        </button>
      </body>
    </html>
  );
}
