import React, { useState } from "react";
import ToneCard from "./components/ToneCard";
import PostResult from "./components/PostResult";
import { TONES } from "./utils/tones";
import { generatePosts } from "./utils/api";
import "./App.css";

export default function App() {
  const [topic, setTopic] = useState("");
  const [selectedTone, setSelectedTone] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const canSubmit = topic.trim().length > 0 && selectedTone && !loading;

  const handleGenerate = async () => {
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await generatePosts({
        topic: topic.trim(),
        tone: selectedTone,
      });
      setResult(data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
    setTopic("");
    setSelectedTone(null);
  };

  const selectedToneData = TONES.find((t) => t.id === selectedTone);

  return (
    <div className='app'>
      <header className='app-header'>
        <div className='header-inner'>
          <div className='logo'>
            <span className='logo-icon' aria-hidden='true'>
              ⚡
            </span>
            <span className='logo-text'>
              Social <strong>Agent</strong>
            </span>
          </div>
          <p className='header-tagline'>
            AI-powered posts for LinkedIn & Instagram
          </p>
        </div>
      </header>

      <main className='app-main'>
        {!result ? (
          <div className='form-section'>
            {/* Topic input */}
            <div className='field-group'>
              <label className='field-label' htmlFor='topic'>
                What's your topic?
              </label>
              <p className='field-hint'>
                Be specific — the more context, the better the post.
              </p>
              <textarea
                id='topic'
                className='topic-input'
                placeholder='e.g. How AI is transforming customer support in 2025...'
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                rows={3}
                maxLength={500}
              />
              <div className='char-count'>{topic.length} / 500</div>
            </div>

            {/* Tone picker */}
            <div className='field-group'>
              <label className='field-label'>Choose your tone</label>
              <p className='field-hint'>
                This shapes the voice and style of both posts.
              </p>
              <div className='tones-grid'>
                {TONES.map((tone) => (
                  <ToneCard
                    key={tone.id}
                    tone={tone}
                    selected={selectedTone === tone.id}
                    onClick={setSelectedTone}
                  />
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className='error-box' role='alert'>
                <span className='error-icon' aria-hidden='true'>
                  ⚠️
                </span>
                <span>{error}</span>
              </div>
            )}

            {/* Submit */}
            <div className='submit-row'>
              <div className='selection-summary'>
                {selectedToneData && (
                  <span>
                    {selectedToneData.icon}{" "}
                    <strong>{selectedToneData.label}</strong> tone selected
                  </span>
                )}
              </div>
              <button
                className='generate-btn'
                onClick={handleGenerate}
                disabled={!canSubmit}
                aria-disabled={!canSubmit}>
                {loading ? (
                  <>
                    <span className='spinner' aria-hidden='true' />
                    Generating posts…
                  </>
                ) : (
                  <>
                    Generate Posts
                    <span className='btn-arrow' aria-hidden='true'>
                      →
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className='result-section'>
            <div className='result-header'>
              <div>
                <h2 className='result-title'>Your posts are ready</h2>
                <p className='result-subtitle'>
                  Copy and paste directly into your platforms.
                </p>
              </div>
              <button className='new-post-btn' onClick={handleReset}>
                ← New post
              </button>
            </div>
            <PostResult
              result={result}
              topic={topic}
              tone={selectedToneData?.label || selectedTone}
            />
          </div>
        )}
      </main>

      <footer className='app-footer'>
        <p>Powered by n8n &amp; AI · Posts generated via your workflow</p>
      </footer>
    </div>
  );
}
