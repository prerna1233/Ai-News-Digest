function Controls({
  text,
  setText,
  modes,
  mode,
  setMode,
  handleSubmit,
  loading,
  error,
}) {
  return (
    <>
      <textarea
        className="digest-textarea"
        placeholder="Paste article..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="digest-modes">
        {modes.map((m) => (
          <button
            key={m.key}
            className={`digest-mode-btn ${
              mode === m.key ? "active" : ""
            }`}
            onClick={() => setMode(m.key)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <button
        className="digest-submit-btn"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Digest"}
      </button>

      {error && (
        <div className="digest-error">
          {error}
        </div>
      )}
    </>
  );
}

export default Controls;