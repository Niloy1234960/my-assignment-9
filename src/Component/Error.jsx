import React from "react";
import { Link } from "react-router";

const Error = () => {
  return (
    <div>
      <div className="flex justify-center">
        <img src="https://i.ibb.co.com/N2fbrgMX/error-404.png" alt="" />
      </div>

      <div className=" text-center mt-8 mb-8">
        <h1 className="text-3xl font-bold mb-4">Oops, page not found!</h1>
        <p className="text-[#627382]">
         The page you are looking for is not available.
        </p>
        <Link to="/" className="btn btn-primary mt-5">Go Back!</Link>
      </div>
    </div>
  );
};

export default Error;
