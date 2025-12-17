import React, { useContext } from 'react'
import { ShopContext } from '../components/Context/ShopContext'
import { useParams } from 'react-router-dom';
import Breadcrum from '../components/Breadcrums/Breadcrum';
import Productdisplay from '../components/ProductDisplay/Productdisplay';
import Descriptionbox from '../components/DescriptionBox/Descriptionbox';
import Relatedproduct from '../components/Relatedproduct/Relatedproduct';

const Product = () => {
  const {all_products}= useContext(ShopContext);
  const{productId}=useParams();
  const product = all_products.find((ele)=>ele.id === Number(productId));
  return (
    <div>
      <Breadcrum product={product}/>
      <Productdisplay product={product}/>
      <Descriptionbox></Descriptionbox>
      <Relatedproduct></Relatedproduct>
    </div>
  )
}

export default Product
