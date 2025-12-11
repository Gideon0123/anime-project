import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
// import { ThemeProvider } from './Context/ThemeContext'
import { FavoriteProvider } from './Context/FavoriteContext'
import { useContext, useEffect } from 'react'
import { ThemeContext } from './Context/ThemeContext'
import NavBar from './Components/NavBar'
import HomePage from './pages/HomePage'
import Footer from './Components/Footer'
import Favorites from './pages/Favorites'
import "./css/App.css"


function App() {
  const { darkMode } = useContext(ThemeContext);

  useEffect(() => {
    if (darkMode) {
      document.body.className = darkMode ? 'dark' : 'light';
    } else {
      document.body.className = '';
    }
  }, [darkMode]);

  return (
    
    <div className='layout'>
      <FavoriteProvider>
        <div>
          <NavBar />
        </div>
        <main className='content'>
          <Routes>
            <Route index element={<HomePage />} />
            <Route path='/favorites' element={<Favorites />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer 
          position="top-center"
          autoClose={3000}
          hideProgressBar={true}
          newestOnTop={false}
          closeOnClick={true}
          pauseOnHover={true}
          draggable={true}
          rtl={false}
          pauseOnFocusLoss
          className={"toast-container"}
          toastClassName={"my-toast"}
          bodyClassName={"toast-body"}
        />
      </FavoriteProvider>
    </div>
  )
}

export default App
