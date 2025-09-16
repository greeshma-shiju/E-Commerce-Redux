import ProductCard from "../product-card/ProductCard";
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from './ProductSlice';


const ProductList = () => {
  const dispatch = useDispatch();
 
  const productList=useSelector((state)=>{return state.products.productList})

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  
  const isloading=useSelector((state)=>{return state.products.inProgress})

  return (
    <div className="container-fluid mt-4" style={{ backgroundColor: '#f5f5f5' }}>
      <div className="row">
        {(isloading)&&(<h5>Loading please wait</h5>)} 
        {productList.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
