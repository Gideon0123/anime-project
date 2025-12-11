import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useContext } from 'react'
import { ThemeContext } from '../Context/ThemeContext'
import "../css/NavBar.css"

function NavBar() {

  const { darkMode, toggleTheme } = useContext(ThemeContext);


  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const iconRef = useRef(null);

  
  

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target) && iconRef.current && !iconRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);
  

  return (
    <nav className={'navbar' + (open ? ' open' : '')}>
      <div className='logo'>
        <Link to="/">Gid-Anime</Link>
      </div>
      <button onClick={() => {
        // console.log("old darkMode:", darkMode);
        toggleTheme();
        // console.log("new darkMode:", darkMode);
      }} className="theme-toggle-button">
        {darkMode ? '☽' : '☀'}
      </button>
      <div className='nav-links-desktop'>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </div>

      <div className='menu-icon' ref={iconRef} onClick={() => setOpen(!open)}>
        {open ? <FaTimes className='times' /> : <FaBars className='bars' />}
      </div>


      {open && <div className='nav-links-mobile' ref={menuRef} onClick={() => setOpen(false)}>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </div>}

    </nav>
  )
}

export default NavBar
