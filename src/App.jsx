import { useState } from 'react'
import RoleSelector from './components/RoleSelector'
import RecommendationsList from './components/RecommendationsList'
import LearningLinks from './components/LearningLinks'
import './App.css'

function App() {
  const [selectedRole, setSelectedRole] = useState(null)
  const [selectedRecommendation, setSelectedRecommendation] = useState(null)
  const [roleGoalState, setRoleGoalState] = useState({})

  const ensureRoleState = (role) => {
    if (!role) return
    setRoleGoalState((prev) => {
      if (prev[role.id]) return prev
      return {
        ...prev,
        [role.id]: { currentIndex: 0, completed: [] }
      }
    })
  }

  const handleRoleChange = (role) => {
    setSelectedRole(role)
    setSelectedRecommendation(null)
    ensureRoleState(role)
  }

  const handleSelectRecommendation = (recommendation, index) => {
    setSelectedRecommendation({ ...recommendation, index })

    if (!selectedRole) return

    setRoleGoalState((prev) => {
      const prevState = prev[selectedRole.id] || { currentIndex: 0, completed: [] }
      if (prevState.completed.includes(index) || prevState.currentIndex === index) {
        return prev
      }

      return {
        ...prev,
        [selectedRole.id]: { ...prevState, currentIndex: index }
      }
    })
  }

  const handleCompleteGoal = (recommendationIndex) => {
    if (!selectedRole) return

    setRoleGoalState((prev) => {
      const prevState = prev[selectedRole.id] || { currentIndex: 0, completed: [] }
      const completedSet = new Set(prevState.completed)
      completedSet.add(recommendationIndex)

      const nextIndex = selectedRole.recommendations.findIndex(
        (_, idx) => !completedSet.has(idx)
      )

      return {
        ...prev,
        [selectedRole.id]: {
          currentIndex: nextIndex === -1 ? prevState.currentIndex : nextIndex,
          completed: Array.from(completedSet)
        }
      }
    })

    setSelectedRecommendation(null)
  }

  const handleBackFromLinks = () => {
    setSelectedRecommendation(null)
  }

  const roleState = selectedRole
    ? roleGoalState[selectedRole.id] || { currentIndex: 0, completed: [] }
    : { currentIndex: 0, completed: [] }

  return (
    <div className="app-container">
      <header>
        <h1>💼 Programming Role Recommendations</h1>
        <p>Discover what to learn next in your programming journey</p>
      </header>

      <main>
        <RoleSelector selectedRole={selectedRole} onRoleChange={handleRoleChange} />

        {selectedRecommendation ? (
          <LearningLinks
            recommendation={selectedRecommendation}
            onBack={handleBackFromLinks}
            onComplete={handleCompleteGoal}
          />
        ) : (
          <RecommendationsList
            role={selectedRole}
            currentGoalIndex={roleState.currentIndex}
            completedGoals={roleState.completed}
            onSelectRecommendation={handleSelectRecommendation}
          />
        )}
      </main>

      <footer>
        <p>Build by learning. Learn by building. 🚀</p>
      </footer>
    </div>
  )
}

export default App
