import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import PublicDashboard from './Pages/PublicDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<h2>Officer Dashboard</h2>} />
        <Route path="/public-dashboard" element={<PublicDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;