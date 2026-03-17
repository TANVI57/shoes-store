import { Link } from "react-router-dom";
import { sportData } from "../data/sportData";
import { shoes } from "../data/shoesData";
import FilterBarSports from "../components/FilterBarSports";

function Sports() {

  return (

    <div className="max-w-[1400px] mx-auto px-10 py-10">

      {/* Breadcrumb */}


      <p className="mb-6 text-sm">
        <Link to="/" className="text-black font-medium hover:underline">
          Home
        </Link>
        <span className="mx-2 text-gray-400">•</span>
        <span className="text-gray-500">Sports</span>
      </p>
   <h1 className="text-4xl font-bold mb-8">
        Sports
        
      </h1>

      {/* Sports Category Images */}

      <div className="grid grid-cols-5 gap-6 mb-12">

        {sportData.map((sport) => (

          <div
            key={sport.id}
            className="relative cursor-pointer group"
          >

            <img
              src={sport.image}
              alt={sport.name}
              className="w-full h-[260px] object-cover group-hover:scale-105 transition duration-300"
            />

            <div className="absolute bottom-4 left-4 text-white font-bold text-lg">
              {sport.name}
            </div>

          </div>

        ))}

      </div>


      {/* SPORTS Title */}

      <h1 className="text-3xl font-bold mb-6">
        SPORTS
      </h1>


      {/* SPORTS FILTER BAR */}

      <FilterBarSports />


      {/* Product Count */}

      <p className="font-semibold mb-6 mt-6">
        {shoes.length} PRODUCTS
      </p>


      {/* Products Grid */}

      <div className="grid grid-cols-4 gap-8">

        {shoes.map((item) => (

          <div key={item.id} className="cursor-pointer">

            <div className="bg-gray-100 h-[240px] flex items-center justify-center rounded-lg">

              <img
                src={item.image}
                alt={item.name}
                className="max-h-[180px]"
              />

            </div>

            <div className="mt-4 flex justify-between">

              <h3 className="text-sm font-semibold w-[70%]">
                {item.name}
              </h3>

              <p className="font-bold">
                ₹{item.price}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Sports;