export default function Episode() {
  return (
    <main className="bg-black text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-4">
        Episode 1
      </h1>

      {/* Preview */}
      <video
        controls
        className="w-full max-w-2xl mb-4"
      >
        <source src="/preview.mp4" type="video/mp4" />
      </video>

      <p className="text-gray-400 mb-4">
        Ceci est un extrait gratuit de l’épisode.
      </p>

      <div className="flex gap-3">
        <button className="bg-red-600 px-4 py-2 rounded">
           Voir complet — 2500 FC
        </button>

        <button className="bg-gray-700 px-4 py-2 rounded">
          Télécharger — 5000 FC
        </button>
      </div>
    </main>
  );
}