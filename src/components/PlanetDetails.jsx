import "./PlanetDetails.css"

export default function PlanetDetails({ planet }) {
  return (
    <div className="planet-container">
      <div className="planet-image-section">
        <img src={planet.images.planet} alt={planet.name} className="planet-image" />
      </div>

      <div className="planet-info">
        <h2 className="planet-name">{planet.name}</h2>
        <p className="planet-text">{planet.overview.content}</p>
        <p className="planet-source">
          Source:{" "}
          <a href={planet.overview.source} target="_blank" rel="noreferrer">
            Wikipedia
          </a>
        </p>
      </div>

      <div className="planet-stats">
        <div className="stat-box">
          <span className="stat-label">Rotation Time</span>
          <span className="stat-value">{planet.rotation}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Revolution Time</span>
          <span className="stat-value">{planet.revolution}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Radius</span>
          <span className="stat-value">{planet.radius}</span>
        </div>
        <div className="stat-box">
          <span className="stat-label">Average Temp.</span>
          <span className="stat-value">{planet.temperature}</span>
        </div>
      </div>
    </div>
  );
}
