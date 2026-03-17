import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useContext } from "react"

import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"

import { AuthContext } from "./context/AuthContext"
import "./App.css"

function ProtectedRoute({ children }) {

  const { token } = useContext(AuthContext)

  if (!token) {
    return <Navigate to="/login" />
  }

  return children
}

function App() {

  const { token } = useContext(AuthContext)

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  )
}

export default App