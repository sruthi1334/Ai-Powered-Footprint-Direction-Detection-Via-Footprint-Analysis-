import { useEffect, useMemo, useState, useCallback } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8001";

export default function Metrics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [predictions, setPredictions] = useState([]);
  const [predictionsLoading, setPredictionsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setLoading(true);
      setError("");
      try {
        console.log("Fetching metrics from:", `${API_BASE}/metrics`);
        const res = await fetch(`${API_BASE}/metrics`);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`Request failed: ${res.status} - ${text}`);
        }
        const json = await res.json();
        console.log("Metrics response:", json);
        if (!cancelled) setData(json);
      } catch (e) {
        console.error("Metrics fetch error:", e);
        if (!cancelled) setError(e.message || "Failed to load metrics");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  // Fetch prediction history
  const fetchPredictions = useCallback(async () => {
    setPredictionsLoading(true);
    try {
      const res = await fetch(`${API_BASE}/predictions?limit=20`);
      if (res.ok) {
        const json = await res.json();
        setPredictions(json.predictions || []);
      }
    } catch (e) {
      console.error("Failed to fetch predictions:", e);
    } finally {
      setPredictionsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    // Initial fetch
    fetchPredictions();

    // Set up auto-refresh every 5 seconds
    const interval = setInterval(() => {
      if (!cancelled) {
        fetchPredictions();
      }
    }, 500000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [fetchPredictions]);

  const aggregate = useMemo(() => {
    if (!data) return null;
    const acc = data?.final?.accuracy;
    return { accuracy: typeof acc === "number" ? acc : null };
  }, [data]);


  return (
    <div className="space-y-6">
      <section className="bg-white shadow rounded p-4">
        <h2 className="text-lg font-medium mb-3">Model Metrics</h2>
        <p className="text-sm text-gray-600 mb-3">
          These metrics are computed on the validation dataset during training.
          They represent overall model performance, not individual predictions.
        </p>
        {loading && <p>Loading…</p>}
        {error && (
          <div className="text-red-600">
            <p>Error: {error}</p>
            <p className="text-sm">Check console for details</p>
          </div>
        )}
        {!loading && !error && !data && <p>No metrics data available</p>}
        {!loading && !error && data && (
          <div className="space-y-3">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-lg">
                <span className="font-semibold">Accuracy:</span>{" "}
                {aggregate?.accuracy != null
                  ? (aggregate.accuracy * 100).toFixed(1) + "%"
                  : "N/A"}
              </p>
            </div>

            {data?.confusion_matrix_image && (
              <div>
                <h3 className="font-medium mb-2">Confusion Matrix</h3>
                <img
                  src={`${API_BASE}${data.confusion_matrix_image}`}
                  alt="confusion matrix"
                  className="max-w-full md:max-w-lg border rounded"
                />
              </div>
            )}
          </div>
        )}
      </section>

      {/* Prediction History Section */}
      <section className="bg-white shadow rounded p-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-medium">Recent Predictions</h2>
          <button
            onClick={fetchPredictions}
            disabled={predictionsLoading}
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {predictionsLoading ? "Refreshing..." : "Refresh"}
          </button>
        </div>
        <p className="text-sm text-gray-600 mb-3">
          Individual predictions made through the app (most recent first).
          Auto-refreshes every 5 seconds.
        </p>

        {/* Current/Latest Prediction Card */}
        {!predictionsLoading && predictions.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
            <h3 className="text-md font-semibold mb-3 text-blue-900">
              Current Prediction
            </h3>
            {(() => {
              const current = predictions[0];
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="space-y-2">
                      <div>
                        <span className="text-sm text-gray-600">
                          Direction:{" "}
                        </span>
                        <span className="font-semibold text-lg">
                          {current.direction}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">
                          Confidence:{" "}
                        </span>
                        <span className="font-semibold text-lg text-blue-700">
                          {(current.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Time: </span>
                        <span className="text-sm">
                          {current.timestamp
                            ? new Date(current.timestamp).toLocaleString()
                            : "—"}
                        </span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Image: </span>
                        <span className="text-sm text-gray-700">
                          {current.image_filename || "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    {current.overlay && (
                      <div>
                        <img
                          src={`${API_BASE}${current.overlay}`}
                          alt={`${current.direction} prediction overlay`}
                          className="max-w-full h-auto border rounded shadow-sm"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {predictionsLoading && (
          <p className="text-sm text-gray-500">Loading predictions...</p>
        )}
        {!predictionsLoading && predictions.length === 0 && (
          <p className="text-sm text-gray-500">
            No predictions yet. Upload an image on the Home page to see
            predictions here.
          </p>
        )}

        {/* Recent Predictions Table */}
        {!predictionsLoading && predictions.length > 0 && (
          <div>
            <h3 className="text-md font-semibold mb-3 mt-4">
              All Recent Predictions
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left border-b">
                    <th className="py-2 pr-4">Time</th>
                    <th className="py-2 pr-4">Image</th>
                    <th className="py-2 pr-4">Predicted Direction</th>
                    <th className="py-2 pr-4">Confidence</th>
                    <th className="py-2 pr-4">Overlay</th>
                  </tr>
                </thead>
                <tbody>
                  {predictions.map((pred, idx) => (
                    <tr
                      key={idx}
                      className={`border-b last:border-0 ${
                        idx === 0 ? "bg-blue-50" : ""
                      }`}
                    >
                      <td className="py-2 pr-4 text-gray-600">
                        {pred.timestamp
                          ? new Date(pred.timestamp).toLocaleString()
                          : "—"}
                      </td>
                      <td className="py-2 pr-4 text-gray-600 text-xs">
                        {pred.image_filename || "—"}
                      </td>
                      <td className="py-2 pr-4 font-medium">
                        {pred.direction}
                      </td>
                      <td className="py-2 pr-4">
                        {(pred.confidence * 100).toFixed(1)}%
                      </td>
                      <td className="py-2 pr-4">
                        {pred.overlay && (
                          <a
                            href={`${API_BASE}${pred.overlay}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline text-xs"
                          >
                            View
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

