import { useState } from "react";
import QRCode from "react-qr-code";
import { toast } from "sonner";

function App() {
  const [text, setText] = useState("");
  const [qrCodeData, setQrCodeData] = useState(null);
  const [error, setError] = useState("");

  const generateQR = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setError("Enter some text or a link to generate a QR code.");
      setQrCodeData(null);
      toast.error("Please enter text or a URL.");
      return;
    }
    setError("");
    setQrCodeData(trimmed);
    toast.success("QR code updated.");
  };

  const handleKeyDown = event => {
    if (event.key === "Enter") {
      generateQR();
    }
  };

  const clearAll = () => {
    setText("");
    setQrCodeData(null);
    setError("");
    toast("Cleared.");
  };

  const downloadQR = () => {
    const svg = document.getElementById("qr-code-svg");
    if (!svg) {
      toast.error("Generate a QR code first.");
      return;
    }
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.download = "qr-code.png";
      downloadLink.href = pngFile;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      toast.success("QR code downloaded.");
    };
    const svgDataUrl =
      "data:image/svg+xml;charset=utf-8;base64," +
      btoa(unescape(encodeURIComponent(svgData)));
    img.src = svgDataUrl;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950/70 shadow-2xl shadow-slate-950/60 backdrop-blur-lg p-6 sm:p-8 space-y-6">
        <header className="space-y-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Instant QR generator
          </p>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Create a QR code in seconds
          </h1>
          <p className="text-sm text-slate-400">
            Paste any text or URL and generate a clean, downloadable QR code
            for it.
          </p>
        </header>

        <main className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="qr-input"
              className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-400"
            >
              Content
            </label>
            <div className="relative">
              <input
                id="qr-input"
                type="text"
                className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-3 pr-24 text-sm text-slate-100 placeholder:text-slate-500 outline-none ring-0 transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/40"
                placeholder="https://your-link.com or any text…"
                value={text}
                onChange={event => setText(event.target.value)}
                onKeyDown={handleKeyDown}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                {text.length ? `${text.length} chars` : "Ready"}
              </span>
            </div>
            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-2.5 text-sm font-medium text-emerald-950 shadow-lg shadow-emerald-500/35 transition hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:bg-emerald-500/40 disabled:text-emerald-900/60"
              onClick={generateQR}
              disabled={!text.trim()}
            >
              <span>Generate QR</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-200 shadow-sm transition hover:border-slate-500 hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:border-slate-800 disabled:text-slate-500"
              onClick={clearAll}
              disabled={!text && !qrCodeData}
            >
              Clear
            </button>
          </div>

          <section className="space-y-3 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-4 py-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-slate-400 uppercase">
                  Preview
                </p>
                <p className="text-xs text-slate-400">
                  Generated QR code appears here, ready to download.
                </p>
              </div>
              {qrCodeData && (
                <span className="inline-flex items-center rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-300">
                  Ready
                </span>
              )}
            </div>

            <div className="mt-2 flex items-center justify-center rounded-2xl bg-slate-50 p-5">
              {qrCodeData ? (
                <QRCode id="qr-code-svg" value={qrCodeData} size={192} />
              ) : (
                <div className="flex flex-col items-center justify-center gap-1 text-xs text-slate-600">
                  <div className="h-20 w-20 rounded-xl border border-dashed border-slate-300" />
                  <p>Type something and hit Generate to see your QR code.</p>
                </div>
              )}
            </div>
          </section>
        </main>

        <footer className="space-y-3">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-950 shadow-md shadow-slate-950/40 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-100 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            onClick={downloadQR}
            disabled={!qrCodeData}
          >
            <span>Download PNG</span>
          </button>
          <p className="text-[10px] text-center text-slate-500">
            Your QR code is generated locally in your browser. Nothing is
            uploaded.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
