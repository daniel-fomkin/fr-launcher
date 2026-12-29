import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Registration from './pages/Auth/Registration/Registration'
import Login from './pages/Auth/Login/Login'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/auth/register' element={<Registration />} />
          <Route path='/auth/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
