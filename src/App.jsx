import React from "react";

// show what Vite actually gives us
console.log("ENV VITE_API_BASE =", import.meta.env.VITE_API_BASE);

export default function App() {
  const [status, setStatus] = React.useState("…");

  // ✅ fallback makes sure we always have a usable base URL
  const base = import.meta.env.VITE_API_BASE || "https://api.lwbc.ltd";

  React.useEffect(() => {
    async function check() {
      try {
        console.log("Fetching:", base + "/health");
        const r = await fetch(base + "/health", { method: "GET" });
        const txt = await r.text();
        console.log("Response:", r.status, r.statusText, txt);

        const d = JSON.parse(txt);
        setStatus(d?.status ?? "UNKNOWN");
      } catch (e) {
        console.error("Fetch error:", e);
        setStatus("DOWN");
      }
    }

    check();
  }, [base]);

  return (
    <main style={{ fontFamily: "system-ui", padding: 24 }}>
      <h1>LWBC • Portal (Wireframe)</h1>
      <p>
        API status: <b>{status}</b>
      </p>
      <p>Base: {base}</p>
      <p style={{ color: "#6b7280" }}>
        Open DevTools (F12) → Console to see logs.
      </p>
    </main>
  );
}
