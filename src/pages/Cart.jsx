import React, { useContext } from 'react'
import Cartitem from '../components/Cartitem/Cartitem'
import { ShopContext } from '../components/Context/ShopContext'

const Cart = () => {
  const{all_products,cartitem,removefromcart}=useContext(ShopContext);
  return (
    <div>
      <Cartitem/>
    </div>
  )
}

export default Cart
