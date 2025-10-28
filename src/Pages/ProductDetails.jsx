import React from 'react';
import { useParams } from 'react-router';
import useProducts from '../hooks/useProductsData';
import { PiDownloadSimple } from 'react-icons/pi';
import { FaStar } from 'react-icons/fa';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';






const ProductDetails = () => {
    
    const {id} = useParams()
    const {products, error, loading} = useProducts()
    const product = products.find(p => String(p.id) === id)
    

    if(loading) return <p>Loading.....</p>

    const handleAddToWishlist = () => {
        const existingList = JSON.parse( localStorage.getItem('Wishlist'))
        console.log(existingList)

        let updateList = []
        if(existingList) {
            const isDuplicate = existingList.some(p => p.id === product.id)
            if(isDuplicate) return alert("Add successful");
            updateList =  [...existingList, product]
        }
        else{
            updateList.push(product)
        }
        localStorage.setItem('Wishlist', JSON.stringify(updateList))
    }
    
    return (
    // <button onClick={handleAddToWishlist}>
    // <div>
    //   <div className="bg-green-100 shadow-sm hover:scale-105 transition ease-in-out p-4 mt-4 mb-4">
    //     <div className="h-[316px] overflow-hidden">
    //       <img
    //         className="w-full h-full object-cover rounded-xl"
    //         src={product.image}
    //         alt=""
    //       />
    //     </div>
    //     <div className="p-4">
    //       <h1>{product.title}</h1>
    //     </div>
    //     <div className="flex justify-between items-center px-4 mb-4">
    //       <div className="badge bg-[#F1F5E8] text-[#00D390]">
    //         <PiDownloadSimple className="w-[16px] h-[16px] text-[#54CF68]"></PiDownloadSimple>
    //         {product.downloads}
    //       </div>
    //       <div className="badge bg-[#FFF0E1] text-[#FF8811]">
    //         <FaStar className="w-[16px] h-[16px] text-[#FF8811]"></FaStar>
    //         {product.ratingAvg}
    //       </div>
    //     </div>
    //   </div>
    // </div>
    // </button>

      
    <div className='mt-8 mb-8 ml-15 mr-15'>
      <div className="md:flex border-b-1 border-gray-400 ">
        <div>
          <img className="h-[350px] w-[350px]" src={product.image} alt="" />
        </div>
        <div className="ml-[50px]">
          <div className="md:ml-10 ">
            <h1 className=" text-4xl font-bold">SmPlan:{product.companyName}</h1>
            <p className="mt-2">
              Developed by <span className="text-[#632EE3]">{product.title}</span>
            </p>
            <p className="border-b-1 border-b-gray-400 mt-8 "></p>
          </div>
          <div className="md:flex justify-around md:ml-5 mt-8">
            <div className="mt-5 md:mt-0">
              <img
                src="https://i.ibb.co.com/9mKqzXh3/icon-downloads.png"
                alt=""
              />
              <p>Downloads</p>
              <h1 className="font-bold text-5xl">{product.downloads}M</h1>
            </div>
            <div className="mt-5 md:mt-0">
              <img
                src="https://i.ibb.co.com/DPBPRBxL/icon-ratings.png"
                alt=""
              />
              <p>Average Ratings</p>
              <h1 className="font-bold text-5xl">{product.ratingAvg}</h1>
            </div>
            <div className="mt-5 md:mt-0">
              <img src="https://i.ibb.co.com/TDPnXv4n/icon-review.png" alt="" />
              <p>Reviews</p>
              <h1 className="font-bold text-5xl">{product.reviews}</h1>
            </div>
          </div>
          <div className="mt-11 md:ml-10">
            {/* <button
              disabled={disabled}
              onClick={hendleAddtoInstallation}
              className="btn bg-[#00D390] text-white p-7"
            >
              {disabled ? "Installed" : "Install Now (291 MB)"}
            </button> */}

            <button onClick={handleAddToWishlist}  className="btn bg-[#00D390] text-white p-7">
                   Install Now
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h1 className="text-2xl font-bold">Ratings</h1>
        <div className=" rounded-xl p-4 h-80">
       <ResponsiveContainer width="100%" height="100%">
      <BarChart
   
        data={ product.ratings}
       
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend/>
        <Bar dataKey="count"  fill="#82ca9d"  />
        
      </BarChart>
    </ResponsiveContainer>
        </div>

      </div>

      <div >
        <h1 className="text-4xl font-bold mb-4">description</h1>
        <p className="text-gray-500">{product.description}</p>
      </div>

      
    </div>

    
    );
};

export default ProductDetails;