"use client";
import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);

  const generate = () => {
    setResult("https://dummyimage.com/512x512/000/fff&text=UGC+AI");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>UGC AI Generator</h1>

      <textarea
        placeholder="Tulis prompt..."
        onChange={(e) => setPrompt(e.target.value)}
      />

      <br /><br />

      <button onClick={generate}>Generate</button>

      {result && <img src={result} style={{ marginTop: 20 }} />}
    </div>
  );
}