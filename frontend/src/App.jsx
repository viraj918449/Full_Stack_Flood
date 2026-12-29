import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import PublicDashboard from './Pages/PublicDashboard';
import AdminDashboard from './Pages/AdminDashboard';
import UserProfile from './Pages/UserProfile';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/public-dashboard" element={<PublicDashboard />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/profile" element={<UserProfile />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;