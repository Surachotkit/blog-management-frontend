import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Auth from './pages/Auth'
import Home from './pages/Home'
import useAuth from './hooks/useAuth';

function App() {
  const { user, login, logout } = useAuth();

  return (
    <BrowserRouter>
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home user={user}/>} />
          <Route path="/Auth" element={<Auth login={login} logout={logout}/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
