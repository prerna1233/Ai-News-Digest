function ResultPanel({ result }) {
  if (!result) return null;

  return (
    <div className="digest-result-panel">
      <h2>AI Digest</h2>

      <div className="digest-result-text">
        {result}
      </div>
    </div>
  );
}

export default ResultPanel;