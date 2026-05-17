import React, { useState } from "react";

function PlatformPost({ platform, content, icon, color }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard not available */
    }
  };

  return (
    <div className="platform-post">
      <div className="platform-header">
        <div className="platform-title">
          <span className="platform-icon" style={{ color }} aria-hidden="true">
            {icon}
          </span>
          <span className="platform-name">{platform}</span>
        </div>
        <button
          className={`copy-btn ${copied ? "copied" : ""}`}
          onClick={handleCopy}
          aria-label={`Copy ${platform} post`}
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <div className="post-content">
        <p>{content}</p>
      </div>
    </div>
  );
}

export default function PostResult({ result, topic, tone }) {
  const linkedin =
    result?.linkedin ||
    result?.linkedinPost ||
    result?.linkedin_post ||
    (typeof result === "object" ? JSON.stringify(result, null, 2) : result);

  const instagram =
    result?.instagram ||
    result?.instagramPost ||
    result?.instagram_post ||
    "";

  return (
    <div className="post-result">
      <div className="result-meta">
        <span className="result-badge topic-badge">📌 {topic}</span>
        <span className="result-badge tone-badge">🎨 {tone}</span>
      </div>

      <div className="posts-grid">
        {linkedin && (
          <PlatformPost
            platform="LinkedIn"
            content={linkedin}
            icon="in"
            color="#0a66c2"
          />
        )}
        {instagram && (
          <PlatformPost
            platform="Instagram"
            content={instagram}
            icon="📸"
            color="#e1306c"
          />
        )}
        {!linkedin && !instagram && (
          <div className="raw-result">
            <p>
              <strong>Raw response:</strong>
            </p>
            <pre>{JSON.stringify(result, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
