'use client';

export default function BackButton() {
  return (
    <button
      onClick={() => window.history.back()}
      className="btn btn-outline-secondary btn-lg px-4"
    >
      Voltar
    </button>
  );
}

