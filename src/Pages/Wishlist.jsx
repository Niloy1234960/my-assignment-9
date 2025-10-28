import React, { useEffect, useState } from "react";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("Wishlist"));
    if (savedList) setWishlist(savedList);
  }, []);

  const sortedItem = () => {
    if (sortOrder === "size-asc") {
      return [...wishlist].sort((a, b) => a.size - b.size);
    } else if (sortOrder === "size-desc")
      return [...wishlist].sort((a, b) => b.size - a.size);
    else {
      return wishlist;
    }
  };

  const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("Wishlist"));
    console.log(existingList);

    let updateList = existingList.filter((p) => p.id !== id);

    setWishlist(updateList);

    localStorage.setItem("Wishlist", JSON.stringify(updateList));
  };

  return (
    <div>
      <div className="text-center mt-12 mb-8">
        <h1 className="text-3xl font-bold">Your Installed Apps</h1>
        <p className="text-[#627382] mt-4">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <label className="form-control w-full max-w-xs">
        <div className="flex justify-between">
          <h1 className="ml-8 text-2xl font-bold">
            {wishlist.length} Apps found
          </h1>
          <select
            className="select select-bordered mr-10 font-semibold p-2"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by size</option>
            <option value="size-asc">High-&gt;low</option>
            <option value="size-desc">Low-&gt;high</option>
          </select>
        </div>
      </label>
      <div>
        {sortedItem().map((p) => (
          <div>
            <div>
              <div className="bg-white shadow-md mr-8 ml-8 rounded-lg p-3 flex justify-between items-center mt-5">
                <div className="flex space-x-5">
                  <img
                    className="h-[80px] w-[80px] rounded-lg"
                    src={p.image}
                    alt=""
                  />
                  <div>
                    <h1 className="font-semibold">Forest: {p.title}</h1>
                    <div className="flex space-x-5 mt-5">
                      <div className="flex items-center">
                        <img
                          className="h-[16px] w-[16px]"
                          src="https://i.ibb.co.com/9mKqzXh3/icon-downloads.png"
                          alt=""
                        />
                        {p.downloads}M
                      </div>
                      <div className="flex items-center">
                        <img
                          className="h-[16px] w-[16px]"
                          src="https://i.ibb.co.com/DPBPRBxL/icon-ratings.png"
                          alt=""
                        />
                        {p.reviews}
                      </div>
                      <div className="flex items-center">{p.size}MB</div>
                    </div>
                  </div>
                </div>
                <div>
                  <button
                    onClick={() => handleRemove(p.id)}
                    className="btn bg-[#00D390] text-white"
                  >
                    Uninstall
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
