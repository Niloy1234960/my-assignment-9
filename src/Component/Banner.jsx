import React from "react";

const Banner = () => {
  return (
    <div>
      <div>
        <h1 className="font-bold text-[35px]  justify-center text-center mb-7">
          We Build <br />{" "}
          <span className="text-purple-500 font-extrabold"> Productive </span>{" "}
          Apps
        </h1>
        <p className="text-center mb-8">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is <br /> to turn your
          ideas into digital experiences that truly make an impact.
        </p>
      </div>
      <div className="flex justify-center text-center gap-5 mb-6">
        <a className="btn btn-outline font-bold" href="https://play.google.com/store/games?hl=en" target="blank">Google play</a>


        <a className="btn btn-outline font-bold" href="https://play.google.com/store/apps?hl=en" target="blank">App store</a>
        
      </div>

      <div className="flex justify-center items-center">
        <img src="https://i.ibb.co/Jjnb2zJr/hero.png" alt="" />
      </div>

      <div className="bg-gradient-to-l from-[#9f62f2] to-[#632ee3] text-white h-[380px]    ">
        <div className=" text-center py-20">
          <h1 className="mb-12  text-2xl font-bold">
            Trusted by Millions, Built for You
          </h1>
          <div className="flex gap-10 justify-center text-center">
            <div>
              <h1>Total Downloads</h1>
              <h1 className="text-4xl font-bold">29.6M</h1>
              <h1>21% more than last month</h1>
            </div>

            <div>
              <h1>Total Reviews</h1>
              <h1 className="text-4xl font-bold">906K</h1>
              <h1>46% more than last month</h1>
            </div>

            <div>
              <h1>Active Apps</h1>
              <h1 className="text-4xl font-bold">132+</h1>
              <h1>31 more will Launch</h1>
            </div>
          </div>
        </div>
      </div>
      <div className=" text-center mt-8 mb-8">
        <h1 className="text-3xl font-bold mb-4">Trending Apps</h1>
        <p  className="text-[#627382]">Explore All Trending Apps on the Market developed by us</p>
      </div>
    </div>
  );
};

export default Banner;
