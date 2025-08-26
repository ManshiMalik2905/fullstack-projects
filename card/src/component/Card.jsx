import React from "react";
import { Heart } from "lucide-react";

const Card = ({ image, title, price, rating }) => {
  return (
    <div className="max-w-sm bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
     
      <div className="relative">
        <img src={image} alt={title} className="w-full h-52 object-cover" />

        
        <span className="absolute top-3 left-3 bg-white text-gray-800 text-xs font-semibold px-3 py-1 rounded-full shadow">
          Guest favourite
        </span>
        
        <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-500 hover:text-white transition">
          <Heart className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-1">₹{price} for 2 nights</p>
        <div className="flex items-center mt-2">
          <span className="text-yellow-500">★</span>
          <span className="ml-1 text-gray-700 font-medium">{rating}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
