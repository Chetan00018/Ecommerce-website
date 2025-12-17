import { createContext, useState } from "react";
import all_products from "../Assets/all_product.js";
export const ShopContext = createContext(null);
const getdefaultcart = () => {
  let cart = {};
  for (let i = 0; i < all_products.length + 1; i++) {
    cart[i] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  const [cartitem, setcartitems] = useState(getdefaultcart());

  const addtocart = (itemId) => {
    setcartitems((prev) => ({ ...prev, [itemId]: prev[itemId] +1 }));
    console.log(cartitem);
  };
  const removefromcart = (itemId) => {
    setcartitems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    console.log(cartitem);
  };

  // const getTotalamount=()=>{
  //   let totlamount=0;
  // }

  const getTotalCartItems = () =>
  {
let totalitem=0;
for(const item in cartitem) {
  if(cartitem[item]>0){
    totalitem+=cartitem[item];
  }
}
return totalitem;
  }

  const ContextValue = {getTotalCartItems, all_products, cartitem, addtocart, removefromcart };
  return (
    <ShopContext.Provider value={ContextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
