import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Header from "./components/header";
import Main from "./components/main";
import Auth from "./components/auth";
import './App.css'

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      <Header user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<Main user={user} />} />
        <Route path="/auth" element={<Auth setUser={setUser} />} />
      </Routes>
    </Router>
  )
}

export default App