import React, { useState } from "react";
import { Link } from "react-router";
import ProductsCart from "../Component/ProductsCart";
import useProducts from "../hooks/useProductsData";
import Banner from "../Component/Banner";

const Home = () => {
  const [data, setData] = useState()
  const { products, loading, error } = useProducts()
  
  const feachuredProducts = products.slice(0, 8)
  console.log(products)
  return (
    
    <div>
        <Banner></Banner>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ml-15 mr-15 mt-6">
        {feachuredProducts.map((product) => (
          <ProductsCart key={product.id} product={product}></ProductsCart>
          
        ))}

        
      </div>
       <div className="mt-8 my-8 flex justify-center">
        <Link className="btn bg-blue-500 text-white" to='/products'>Show All</Link>
    </div>
    </div>
  );
};

export default Home;
