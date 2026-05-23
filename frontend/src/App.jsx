
import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Controls from "./components/Controls";
import ResultPanel from "./components/ResultPanel";

function App() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const modes = [
    { key: "summary", label: "Summary" },
    { key: "keyFacts", label: "Key Facts" },
    { key: "eli5", label: "Explain Like 12" },
    { key: "biasCheck", label: "Bias Check" },
  ];

  const handleSubmit = async () => {
    setError("");
    setResult("");

    const cleanedText = text
      .split("\n")
      .filter((line) => line.trim() !== "")
      .join("\n");

    if (!cleanedText) {
      return setError("Please enter article text");
    }

    if (cleanedText.length > 4000) {
      return setError("Maximum 4000 characters allowed");
    }

    if (!mode) {
      return setError("Please select a mode");
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://ai-news-digest-0mlc.onrender.com/api/digest",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text: cleanedText,
            mode,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setResult(data.result);

    } catch (error) {
      setError("Failed to generate digest");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="digest-bg">
      <div className="digest-card">

        <Header />

        <Controls
          text={text}
          setText={setText}
          modes={modes}
          mode={mode}
          setMode={setMode}
          handleSubmit={handleSubmit}
          loading={loading}
          error={error}
        />

        <ResultPanel result={result} />

      </div>
    </div>
  );
}

export default App;