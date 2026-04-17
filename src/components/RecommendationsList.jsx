export default function RecommendationsList({ role, currentGoalIndex, completedGoals, onSelectRecommendation }) {
  if (!role) {
    return (
      <div className="recommendations-container">
        <div className="placeholder">
          <p>👉 Select a role above to see learning recommendations</p>
        </div>
      </div>
    );
  }

  const completedSet = new Set(completedGoals)
  const allCompleted = completedGoals.length === role.recommendations.length && role.recommendations.length > 0

  return (
    <div className="recommendations-container">
      <h2>{role.name} - Learning Recommendations</h2>
      {allCompleted && (
        <div className="placeholder">
          <p>🎉 All recommendations completed for this role. Review any resource again or choose another role.</p>
        </div>
      )}
      <ul className="recommendations-list">
        {role.recommendations.map((recommendation, index) => {
          const isCurrent = index === currentGoalIndex && !completedSet.has(index)
          const isCompleted = completedSet.has(index)

          return (
            <li
              key={index}
              className={`recommendation-item ${isCurrent ? 'current-goal' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => onSelectRecommendation(recommendation, index)}
            >
              <div>
                {recommendation.title}
                <span className={`recommendation-badge ${isCurrent ? 'badge-next' : isCompleted ? 'badge-completed' : ''}`}>
                  {isCurrent ? 'Next goal' : isCompleted ? 'Completed' : ''}
                </span>
              </div>
              <span className="click-hint">→ Click to see learning resources</span>
            </li>
          )
        })}
      </ul>
    </div>
  );
}
