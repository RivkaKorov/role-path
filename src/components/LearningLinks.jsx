export default function LearningLinks({ recommendation, onBack, onComplete }) {
  if (!recommendation) {
    return null;
  }

  const recommendationIndex = typeof recommendation.index === 'number' ? recommendation.index : null

  return (
    <div className="learning-links-container">
      <div className="learning-links-actions">
        <button className="back-button" onClick={onBack}>
          ← Back to Recommendations
        </button>
        <button
          className="complete-button"
          onClick={() => recommendationIndex !== null && onComplete(recommendationIndex)}
          disabled={recommendationIndex === null}
        >
          Mark as completed
        </button>
      </div>

      <div className="learning-links-content">
        <h2>{recommendation.title}</h2>

        <div className="links-grid">
          {recommendation.learningLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="learning-link-card"
            >
              <div className="link-header">
                <h3>{link.title}</h3>
                <span className="platform-badge">{link.platform}</span>
              </div>
              <p className="link-description">{link.description}</p>
              <div className="link-footer">
                <span className="external-icon">🔗 Open in new tab</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
