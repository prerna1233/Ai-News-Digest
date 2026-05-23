import hero from "../assets/hero.png";

function Header() {
  return (
    <div className="digest-header">
      <img src={hero} alt="hero" className="digest-hero" />

      <div>
        <h1 className="digest-title">AI News Digest</h1>

        <p className="digest-subtitle">
          Summarize, analyze, and check bias in news articles
        </p>
      </div>
    </div>
  );
}

export default Header;