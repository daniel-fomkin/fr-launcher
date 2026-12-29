import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Registration from './pages/Auth/Registration/Registration'
import Login from './pages/Auth/Login/Login'
import Home from './pages/Launcher/Home/Home'
import Navigation from './pages/Launcher/Navigation/Navigation'
import { useState } from 'react'
import type { Pages } from './types'

function App() {
  const [isNavOpen, setIsNavOpen] = useState<boolean>(true);
  const [page, setPage] = useState<Pages>("home");

  function changeNavState() {
    setIsNavOpen(prev => !prev);
  }

  function changePage(page: Pages) {
    setPage(page);
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Navigation activePage={page} open={isNavOpen} navButtonFn={changeNavState} />}>
            <Route path='/' element={<Home />} />
          </Route>

          <Route path='/auth/register' element={<Registration />} />
          <Route path='/auth/login' element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
