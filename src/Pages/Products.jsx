import React, { useState } from "react";
import useProducts from "../hooks/useProductsData";
import ProductsCart from "../Component/ProductsCart";

const Products = () => {
  const { products } = useProducts();
  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();

  const searchedProducts = term
    ? products.filter((product) =>
        product.title.toLocaleLowerCase().includes(term)
      )
    : products;

  return (
    <div>
      <div className=" text-center mt-8 mb-8">
        <h1 className="text-3xl font-bold mb-4">Our All Applications</h1>
        <p className="text-[#627382]">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="flex justify-between mt-8">
        <h1 className="ml-[55px] font-bold">
          ({searchedProducts.length}) App found
        </h1>
        <label className="input mr-15">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="Search"
            placeholder="Search apps"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ml-15 mr-15 mt-6">
        {searchedProducts.map((product) => (
          <ProductsCart key={product.id} product={product}></ProductsCart>
        ))}
      </div>
    </div>
  );
};

export default Products;
