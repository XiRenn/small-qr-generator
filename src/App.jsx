import { useState } from "react";
import QRCode from "react-qr-code";

function App() {
  const [text, setText] = useState("");
  const [qrCodeData, setQrCodeData] = useState(null);

  const generateQR = () => {
    // This will trigger the QRCode component to render
    setQrCodeData(text);
  };

  const downloadQR = () => {
    const svg = document.getElementById("qr-code-svg");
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
    };
    img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col gap-4 w-[380px]">
        <h2 className="text-xl font-bold mb-2 text-gray-700">QR Generator</h2>
        <input
          type="text"
          className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Enter text or link..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button
          className="mt-6 px-4 py-2 bg-indigo-500 text-white rounded"
          onClick={generateQR}
        >
          Generate QR
        </button>

        {qrCodeData && (
          <div className="flex justify-center p-4 bg-gray-50 rounded">
            {/* The QRCode component renders as an SVG by default */}
            <QRCode id="qr-code-svg" value={qrCodeData} size={200} />
          </div>
        )}

        {qrCodeData && (
          <button
            className="mt-6 px-8 py-6 bg-blue-500 text-white rounded"
            onClick={downloadQR}
          >
            Download QR
          </button>
        )}
      </div>
    </div>
  );
}

export default App;