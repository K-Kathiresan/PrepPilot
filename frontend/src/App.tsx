import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [backend, setBackend] = useState("Checking...");
  const [database, setDatabase] = useState("Checking...");

  useEffect(() => {
    api
      .get("/api/health")
      .then((response) => {
        setBackend(
          response.data.status === "healthy"
            ? "Connected"
            : "Unavailable"
        );
      })
      .catch(() => setBackend("Disconnected"));

    api
      .get("/api/health/db")
      .then((response) => {
        setDatabase(
          response.data.status === "connected"
            ? "Connected"
            : "Unavailable"
        );
      })
      .catch(() => setDatabase("Disconnected"));
  }, []);

  const systems = [
    { name: "React Frontend", status: "Connected" },
    { name: "FastAPI Backend", status: backend },
    { name: "MySQL Database", status: database },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <h1 className="text-4xl font-bold text-blue-400">
          PrepPilot
        </h1>

        <p className="text-slate-400 mt-2 mb-8">
          System Status — Development Environment
        </p>

        <div className="space-y-4">
          {systems.map((system) => (
            <div
              key={system.name}
              className="flex justify-between items-center bg-slate-900 border border-slate-800 rounded-xl p-5"
            >
              <span>{system.name}</span>

              <span
                className={
                  system.status === "Connected"
                    ? "text-green-400"
                    : system.status === "Checking..."
                    ? "text-yellow-400"
                    : "text-red-400"
                }
              >
                {system.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;