// Temporary entry point. The original SnapProfit frontend (src/) was not
// included in the repository, so this placeholder keeps the build working.
// Replace this folder with the exported app source when it is available.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Receipt } from "lucide-react";
import "./index.css";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
          <Receipt className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight">SnapProfit</h1>
        <p className="mt-3 text-[#F4F1EC]/70">
          AI receipt scanner &amp; daily profit tracker.
        </p>
        <p className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[#F4F1EC]/60">
          The app is being updated. Please check back soon.
        </p>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
