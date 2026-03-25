import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Addemp from './pages/Addemp'
import Viewemp from './pages/Viewemp'
import Addtask from './pages/Addtask'
import Login from './pages/Login'
import { useSelector } from 'react-redux'
import Mytask from './pages/Mytask'

const App = () => {
  const { user, isAuth } = useSelector(state => state.auth);
  return (
    <>
      <Routes>
        {/* Login Route */}
        <Route
          path="/login"
          element={
            isAuth ? <Navigate to="/" /> : <Login />
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            isAuth ? <Home /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/add-emp"
          element={
            isAuth ? <Addemp /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/view-emp"
          element={
            isAuth ? <Viewemp /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/add-task"
          element={
            isAuth ? <Addtask /> : <Navigate to="/login" />
          }
        />
        <Route
          path="/my-task"
          element={
            isAuth ? <Mytask /> : <Navigate to="/login" />
          }
        />
      </Routes>
    </>
  )
}

export default App
