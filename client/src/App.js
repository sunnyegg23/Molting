// src/App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import CalendarPage from './components/CalendarPage';
import WorkingHabitsPage from "./components/workingHabitsPage";
import TaskOverview from "./components/TaskOverview";
import SelfSpace from "./components/SelfSpace";
import GoalDetail from './components/GoalDetail';
import LoginPage from './components/LoginPage';

function ProtectedRoute({ children, allowDuringSetup = false }) {
  const { currentUser, isNewUser, setupComplete } = useAuth();

  if (!currentUser) return <Navigate to="/login" />;
  if (isNewUser && !setupComplete && !allowDuringSetup) {
    return <Navigate to="/WorkingHabitsPage" />;
  }
  return children;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/WorkingHabitsPage" element={
            <ProtectedRoute allowDuringSetup={true}><WorkingHabitsPage /></ProtectedRoute>
          } />
          <Route path="/" element={<ProtectedRoute><CalendarPage /></ProtectedRoute>} />
          <Route path="/TaskOverview" element={<ProtectedRoute><TaskOverview /></ProtectedRoute>} />
          <Route path="/SelfSpace" element={<ProtectedRoute><SelfSpace /></ProtectedRoute>} />
          <Route path="/calendar/:goalId" element={<ProtectedRoute><CalendarPage /></ProtectedRoute>} />
          <Route path="/GoalDetail/:goalId" element={<ProtectedRoute><GoalDetail /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
