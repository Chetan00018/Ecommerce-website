import React, { useContext, useRef } from 'react'
import './Navbar.css';
import  logo from '../Assets/logo.png';
import dropdown from '../Assets/drop-down-icon.png';
import cart_icon from '../Assets/cart_icon.png'
import { Link } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
const Navbar = () => {

  const dropdown_toggle=(e)=>{
    menuref.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  }

  const{getTotalCartItems}=useContext(ShopContext);
  const menuref=useRef();
  return (
    <div className='navbar'>
      <div className='nav_logo'>
        <img src={logo} alt="" />
        <p>Shopper</p>
      </div>
      <img src={dropdown} onClick={dropdown_toggle} alt="" className='navdropdown' />
      <ul className='nav-menu' ref={menuref}>
        <li> <Link to='/' style={{textDecoration:"none"}}>Shop</Link></li>
        <li><Link to='/mens' style={{textDecoration:"none"}}>Mens</Link></li>
        <li><Link to='/womens' style={{textDecoration:"none"}}>Womens</Link></li>
        <li><Link to='/kids' style={{textDecoration:"none"}}>Kids</Link></li>
      </ul>
    
    <div className='nav-login-cart'>
     <Link to='/login' style={{textDecoration:"none"}}><button>Login</button></Link> 
      <Link to='/cart' style={{textDecoration:"none"}}><img src={cart_icon} alt="" /></Link>
      <div className="nav-cart-count">{getTotalCartItems()}</div>
    </div>

    </div>
  )
}

export default Navbar
