import { useMemo, useRef, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8001";

export default function Home() {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => !!file && !loading, [file, loading]);

  async function onSubmit(e) {
    e.preventDefault();
    if (!file) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch(`${API_BASE}/predict`, {
        method: "POST",
        body: form,
      });
      if (!res.ok) {
        const err = await safeJson(res);
        throw new Error(
          err?.detail || err?.error || `Request failed: ${res.status}`
        );
      }
      const data = await res.json();
      console.log("Prediction response:", data);
      console.log("All probabilities:", data.all_probabilities);
      setResult(data);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  function onReset() {
    setFile(null);
    setResult(null);
    setError("");
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div className="space-y-6">
      <section className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-medium mb-3">Upload an image</h2>
        <form onSubmit={onSubmit} className="space-y-3">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm"
          />
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={!canSubmit}
              className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
            >
              {loading ? "Predicting…" : "Predict direction"}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="px-4 py-2 rounded bg-gray-200 text-gray-900"
            >
              Try again
            </button>
          </div>
        </form>
        {error && <p className="text-red-600 mt-3">{error}</p>}
      </section>

      {file && (
        <section className="bg-white shadow rounded p-4">
          <h3 className="text-lg font-medium mb-3">Uploaded Image</h3>
          <img
            src={URL.createObjectURL(file)}
            alt="uploaded"
            className="max-w-full md:max-w-md rounded border"
          />
        </section>
      )}

      {result && (
        <section className="bg-white shadow rounded p-4">
          <h3 className="text-lg font-medium mb-3">Prediction Result</h3>
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm text-gray-600 mb-2">
                  Prediction Overlay
                </h4>
                <img
                  src={`${API_BASE}${result.overlay}`}
                  alt="prediction overlay"
                  className="max-w-full md:max-w-md rounded border shadow-sm"
                />
              </div>
            </div>
            <div className="space-y-3 flex-1">
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">
                  Predicted Direction
                </p>
                <p className="text-2xl font-bold text-blue-700">
                  {result.direction}
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">Confidence</p>
                <p className="text-2xl font-bold text-green-700">
                  {(result.confidence * 100).toFixed(1)}%
                </p>
              </div>

              {/* {result.all_probabilities &&
              Object.keys(result.all_probabilities).length > 0 ? (
                <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-sm font-semibold text-gray-700 mb-3">
                    All Class Probabilities
                  </p>
                  <div className="space-y-2">
                    {Object.entries(result.all_probabilities)
                      .sort(([, a], [, b]) => (b || 0) - (a || 0)) // Sort by probability descending
                      .map(([className, prob]) => {
                        // Map numeric keys to direction names if needed
                        const directionMap = {
                          0: "North",
                          1: "South",
                          2: "East",
                          3: "West",
                        };
                        const displayName =
                          directionMap[String(className)] || className;
                        return (
                          <div
                            key={className}
                            className="flex items-center justify-between py-1"
                          >
                            <span className="text-sm font-medium text-gray-700 capitalize">
                              {displayName}:
                            </span>
                            <span
                              className={`text-sm font-bold ${
                                displayName.toLowerCase() ===
                                result.direction?.toLowerCase()
                                  ? "text-green-600"
                                  : "text-gray-600"
                              }`}
                            >
                              {((prob || 0) * 100).toFixed(1)}%
                            </span>
                          </div>
                        );
                      })}
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-sm text-yellow-700">
                    Class probabilities not available
                  </p>
                </div>
              )} */}

              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Model Version</p>
                <p className="font-medium">{result.model_version}</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

async function safeJson(res) {
  try {
    return await res.json();
  } catch {
    return null;
  }
}
