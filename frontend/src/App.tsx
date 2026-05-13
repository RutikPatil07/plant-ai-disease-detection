import { useState } from "react";

import {
  UploadCloud,
  ShieldCheck,
  BarChart2,
  LightbulbIcon,
} from "lucide-react";

import ChatWidget from "./ChatWidget";

interface Message {
  sender: "user" | "bot";
  text: string;
}

interface Prediction {
  disease: string;
  confidence: number;
  advice: string;
}

function App() {

  const [currentScreen, setCurrentScreen] =
    useState<"main" | "detection">("main");

  const [chatOpen, setChatOpen] = useState(false);

  // CHAT
  const [query, setQuery] = useState("");

  const [messages, setMessages] =
    useState<Message[]>([]);

  // IMAGE
  const [file, setFile] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  const [result, setResult] =
    useState<Prediction | null>(null);

  const [loading, setLoading] =
    useState(false);

  // ---------------- CHAT BOT ----------------

  const askBot = async () => {

    if (!query.trim()) return;

    const userMessage = query;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setQuery("");

    try {

      const response = await fetch(
        "http://localhost:3000/ask",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            query: userMessage,
          }),
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text:
            data.answer ||
            "No response received.",
        },
      ]);

    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text:
            "Unable to connect to AI server.",
        },
      ]);
    }
  };

  // ---------------- IMAGE ----------------

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    if (!e.target.files?.[0]) return;

    const selectedFile =
      e.target.files[0];

    setFile(selectedFile);

    setPreview(
      URL.createObjectURL(selectedFile)
    );

    setResult(null);
  };

  const uploadImage = async () => {

    if (!file) return;

    setLoading(true);

    const formData = new FormData();

    formData.append("file", file);

    try {

      const response = await fetch(
        "http://localhost:4000/detect",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      setResult(data);

    } catch (error) {

      console.error(error);

      alert(
        "Image upload failed."
      );

    } finally {

      setLoading(false);
    }
  };

  // ---------------- MAIN SCREEN ----------------

  if (currentScreen === "main") {

    return (
      <div className="min-h-screen bg-[url('/bg_img.jpg')] bg-cover bg-center relative overflow-hidden">

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Glow */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>

        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>

        {/* CONTENT */}
        <div className="relative z-10">

          {/* HEADER */}
          <header className="flex items-center justify-between px-8 py-5">

            <div className="flex items-center gap-4">

              <img
                src="/plantai.png"
                alt="logo"
                className="h-14"
              />

              <div>
                <h1 className="text-3xl font-bold text-white">
                  Plant AI
                </h1>

                <p className="text-green-200 text-sm">
                  Smart Disease Detection
                </p>
              </div>
            </div>

            <button
              onClick={() => setChatOpen(true)}
              className="bg-white/10 border border-white/20 backdrop-blur-md text-white px-5 py-2 rounded-full hover:bg-white/20 transition"
            >
              AI Assistant
            </button>
          </header>

          {/* HERO */}
          <section className="min-h-[80vh] flex items-center justify-center px-6">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl">

              {/* LEFT */}
              <div>

                <div className="bg-green-500/20 border border-green-400/30 text-green-200 inline-flex px-4 py-2 rounded-full mb-6">
                  🌱 AI Powered Agriculture
                </div>

                <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
                  Detect Plant
                  <span className="text-green-400">
                    {" "}Diseases{" "}
                  </span>
                  Instantly
                </h1>

                <p className="mt-8 text-lg text-gray-200 leading-relaxed">
                  Upload plant leaf images and let our AI identify diseases,
                  analyze confidence levels, and provide expert advice.
                </p>

                <div className="mt-10 flex flex-wrap gap-5">

                  <button
                    onClick={() =>
                      setCurrentScreen("detection")
                    }
                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 text-white px-8 py-4 rounded-2xl font-bold shadow-2xl transition"
                  >
                    Try Detection
                  </button>

                  <button
                    onClick={() =>
                      setChatOpen(true)
                    }
                    className="bg-white/10 border border-white/20 backdrop-blur-md text-white px-8 py-4 rounded-2xl hover:bg-white/20 transition"
                  >
                    Ask AI Bot
                  </button>
                </div>

                {/* STATS */}
                <div className="mt-14 grid grid-cols-3 gap-5">

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-center border border-white/10">
                    <h2 className="text-3xl font-black text-green-400">
                      98%
                    </h2>

                    <p className="text-gray-300 text-sm">
                      Accuracy
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-center border border-white/10">
                    <h2 className="text-3xl font-black text-green-400">
                      24/7
                    </h2>

                    <p className="text-gray-300 text-sm">
                      AI Support
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 text-center border border-white/10">
                    <h2 className="text-3xl font-black text-green-400">
                      AI
                    </h2>

                    <p className="text-gray-300 text-sm">
                      Smart Analysis
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="relative flex justify-center">

                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-[40px] p-8 shadow-2xl max-w-md">

                  <img
                    src="/plantai.png"
                    alt="plant"
                    className="w-full rounded-3xl"
                  />

                  <div className="mt-6 space-y-5">

                    <div className="bg-white/10 p-4 rounded-2xl border border-white/10 flex items-center justify-between">

                      <div>
                        <p className="text-gray-300 text-sm">
                          AI Detection
                        </p>

                        <h3 className="text-white font-bold text-lg">
                          Disease Scan Ready
                        </h3>
                      </div>

                      <div className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center text-2xl">
                        🌿
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-5 text-white">

                      <p className="text-sm opacity-90">
                        Latest Scan Accuracy
                      </p>

                      <h2 className="text-4xl font-black">
                        98.7%
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FEATURES */}
          <section className="px-6 pb-20">

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

              {/* CARD 1 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center">

                <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-4xl mb-5">
                  📷
                </div>

                <h3 className="text-white text-xl font-bold mb-3">
                  Upload Image
                </h3>

                <p className="text-gray-300">
                  Upload leaf images directly from your device.
                </p>
              </div>

              {/* CARD 2 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center">

                <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-4xl mb-5">
                  🤖
                </div>

                <h3 className="text-white text-xl font-bold mb-3">
                  AI Detection
                </h3>

                <p className="text-gray-300">
                  AI instantly analyzes plant diseases.
                </p>
              </div>

              {/* CARD 3 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center">

                <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-4xl mb-5">
                  📊
                </div>

                <h3 className="text-white text-xl font-bold mb-3">
                  Smart Analysis
                </h3>

                <p className="text-gray-300">
                  Get complete disease confidence reports.
                </p>
              </div>

              {/* CARD 4 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-center">

                <div className="w-20 h-20 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-4xl mb-5">
                  💡
                </div>

                <h3 className="text-white text-xl font-bold mb-3">
                  Expert Advice
                </h3>

                <p className="text-gray-300">
                  Receive AI treatment recommendations.
                </p>
              </div>
            </div>
          </section>

          {/* CHAT */}
          <ChatWidget
            isOpen={chatOpen}
            onClose={() => setChatOpen(false)}
            onOpen={() => setChatOpen(true)}
            messages={messages}
            query={query}
            setQuery={setQuery}
            askBot={askBot}
          />
        </div>
      </div>
    );
  }

  // ---------------- DETECTION SCREEN ----------------

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-50 p-6">

      <button
        onClick={() =>
          setCurrentScreen("main")
        }
        className="mb-6 bg-green-500 text-white px-5 py-2 rounded-lg"
      >
        Back
      </button>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Upload */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">

          <h2 className="text-3xl font-bold text-center text-green-700">
            Upload Leaf Image
          </h2>

          <label className="mt-8 flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-green-300 rounded-3xl bg-green-50 cursor-pointer">

            <UploadCloud
              size={55}
              className="text-green-600 mb-4"
            />

            <p className="text-lg font-medium">
              Click to Upload
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-6 w-full h-72 object-cover rounded-2xl"
            />
          )}

          <button
            onClick={uploadImage}
            disabled={!file || loading}
            className="w-full mt-6 bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl"
          >
            {loading
              ? "Analyzing..."
              : "Detect Disease"}
          </button>
        </div>

        {/* RESULT */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">

          <h2 className="text-3xl font-bold text-center text-green-700 mb-8">
            Analysis Result
          </h2>

          {!result ? (
            <div className="flex flex-col items-center justify-center h-[400px] text-gray-400">

              <ShieldCheck size={70} />

              <p className="mt-4 text-lg">
                No Result Yet
              </p>
            </div>
          ) : (
            <div className="space-y-6">

              <div className="bg-green-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Disease
                </p>

                <h2 className="text-2xl font-bold text-green-700">
                  {result.disease}
                </h2>
              </div>

              <div className="bg-blue-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Confidence
                </p>

                <h2 className="text-2xl font-bold text-blue-700">
                  {(result.confidence * 100).toFixed(2)}%
                </h2>
              </div>

              <div className="bg-yellow-50 p-5 rounded-2xl">
                <p className="text-gray-500">
                  Advice
                </p>

                <p className="text-lg font-medium text-yellow-700">
                  {result.advice}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <ChatWidget
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onOpen={() => setChatOpen(true)}
        messages={messages}
        query={query}
        setQuery={setQuery}
        askBot={askBot}
      />
    </div>
  );
}

export default App;