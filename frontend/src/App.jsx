import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Login from './Pages/Login';
import Register from './Pages/Register';
import PublicDashboard from './Pages/PublicDashboard';
import AdminDashboard from './Pages/AdminDashboard';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/signup" element={<Register />} />
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/public-dashboard" element={<PublicDashboard />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;