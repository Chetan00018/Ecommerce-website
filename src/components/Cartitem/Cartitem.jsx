import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import remove_icon from '../Assets/cart_cross_icon.png';
import './Cartitem.css';
const Cartitem = () => {
  const{all_products,removefromcart,cartitem}=useContext(ShopContext);
  return (
    <div className='cartitem'>
      <div className="cartitem-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_products.map((e)=>{
     if(cartitem[e.id]>0){
      return<div>
      <div className="cartitem-format cartitem-format-main">
        <img src={e.image} alt="" className='carticon-product-icon' />
        <p>{e.name}</p>
        <p>{e.new_price}</p>
        <button className='cartitems-quantity'>{cartitem[e.id]}</button>
        <p>${e.new_price*cartitem[e.id]}</p>
        <img  className='carticon-remove-icon'src={remove_icon} onClick={()=>{removefromcart(e.id)}} alt="" />
      </div>
      <hr />
    </div>
     }
     return null;
      })}
      <div className="cartitems-down">
        <div className="cartitem-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cart-item-total-item">
              <p>Subtotal</p>
              <p>${0}</p>
            </div>
            <hr />
            <div  className="cart-item-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div  className="cart-item-total-item">
           <h3>Total</h3>
             <h3>${0}</h3>
            </div>
          </div>
          <button>PROCEED TO CHECKOUT</button>
        </div>
        <div className="cartitem-promocode">
          <p>If you have promo code,Enter it here</p>
          <div className="cartitem-promobox">
            <input type="text" placeholder='promo code' />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cartitem
