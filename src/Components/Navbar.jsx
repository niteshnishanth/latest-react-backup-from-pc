import React from 'react'
import { useNavigate, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import SidePanel from './SidePanel';
function Navbar({isLoggedIn,setIsLoggedIn,showSignIn,setShowSignIn, username,setUsername, setNavCategory,setSidePanel}) {
  const navigate = useNavigate();
  const handleDropdownClick=(e)=>{
    const categoryItem=e.target.closest('[data-category],[data-parent]')
    if(!categoryItem)
      return
    const parent=categoryItem.getAttribute('data-parent')
    const category=categoryItem.getAttribute('data-category')
    setSidePanel?.(parent)
    setNavCategory?.(category)
    console.log(parent,category)
  } 
  return (   
     <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light custom-navbar">
  <div className="container-fluid"> 
 
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0" onClick={handleDropdownClick}>
        <li className="nav-item">
          <Link className="nav-link" aria-current="page" to="/" onClick={() => { setShowSignIn?.(false); navigate('/'); sidePanel('Home')}}>Home</Link>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle"  id="listingsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-parent="Listings">
           Listings
          </a>
          <ul className="dropdown-menu" aria-labelledby="listingsDropdown">
            <li><a className="dropdown-item" data-parent="Listings" data-category="Services" >Services</a></li>
            <li><a className="dropdown-item" data-parent="Listings" data-category="LRealEstate" >Real Estate</a></li>
            <li><a className="dropdown-item" data-parent="Listings"  data-category="Business" >Business</a></li>
            <li><a className="dropdown-item" data-parent="Listings"  data-category="Health" >Health</a></li>
            <li><a className="dropdown-item" data-parent="Listings"  data-category="Travel" >Travel</a></li>
             <li><a className="dropdown-item" data-parent="Listings"  data-category="LGeneral">General</a></li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle"  id="eventsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-parent="Events">
            Events
          </a>
          <ul className="dropdown-menu" aria-labelledby="eventsDropdown">
            <li><a className="dropdown-item" data-parent="Events" data-category="Movies">Movies</a></li>
            <li><a className="dropdown-item" data-parent="Events" data-category="Religious" >Religious</a></li>
            <li><a className="dropdown-item" data-parent="Events" data-category="Sports" >Sports</a></li>
            <li><a className="dropdown-item" data-parent="Events" data-category="Music">Music</a></li>
            <li><a className="dropdown-item" data-parent="Events" data-category="Other">Other</a></li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle"  id="classifiedsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-parent="Classifieds">
            Classifieds
          </a>
          <ul className="dropdown-menu" aria-labelledby="classifiedsDropdown">
            <li><a className="dropdown-item" data-parent="Classifieds" data-category="CGeneral">General</a></li>
            <li><a className="dropdown-item" data-parent="Classifieds" data-category="Auto" >Auto</a></li>
            <li><a className="dropdown-item" data-parent="Classifieds" data-category="CRealEstate" >Real Estate</a></li>
            <li><a className="dropdown-item" data-parent="Classifieds" data-category="Roommates" >Roommates</a></li>
          </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle"  id="dealsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-parent="Deals">
            Deals
          </a>
          <ul className="dropdown-menu" aria-labelledby="dealsDropdown">
            <li><a className="dropdown-item" data-parent="Deals" data-category="Dining&Grocery" >Dining & Grocery</a></li>
            <li><a className="dropdown-item" data-parent="Deals" data-category="Fashion" >Fashion</a></li>
            <li><a className="dropdown-item" data-parent="Deals" data-category="ComputerTraining" >Computer Training</a></li>

          </ul>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle"  id="galleryDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-parent="Gallery">
            Gallery
          </a>
          <ul className="dropdown-menu" aria-labelledby="gallerysDropdown">
            <li><a className="dropdown-item" >Pictures</a></li>
            <li><a className="dropdown-item" >Videos</a></li>
          </ul>
        </li>
           <li className='nav-item'><a className='nav-link' >Contact Us</a></li>
      </ul>
      <form className="d-flex">
    {!isLoggedIn?(
      <button className="btn btn-outline-success" type="button" onClick={() => { setShowSignIn?.(true); navigate('/', { replace: true }); }}>SignIn</button>
    ):(
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
      <li className="nav-item dropdown">
        <a className="nav-link dropdown-toggle customclass"  id="userDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
          {sessionStorage.getItem('username')}
        </a>
        <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
          <li><a className="dropdown-item" >Profile</a></li>
          <li><a className="dropdown-item"  onClick={()=>{navigate('/CardsContainer',{replace:true})}}>View Posts</a></li>
          <li><a className="dropdown-item" >Settings</a></li>
          <li><a className="dropdown-item" >Post Classified</a></li>
          <li><a className="dropdown-item" >Post Event</a></li>
          <li><a className="dropdown-item" >Post Listing</a></li>
          <li><hr className="dropdown-divider" /></li>
          <li><button className="dropdown-item" onClick={() => {
            setIsLoggedIn?.(false);
            setUsername?.(null);  
            sessionStorage.removeItem('isLoggedIn');
            sessionStorage.removeItem('username');
            setShowSignIn?.(true);
            navigate('/', { replace: true });
          }}>Logout</button></li>

        </ul>
      </li>
        </ul>
        )}
        
      </form>
    </div>
  </div>
</nav>
</>
  )
}

export default Navbar