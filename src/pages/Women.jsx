import { Link } from "react-router-dom";
import { shoes } from "../data/shoesData";
import FilterBarSports from "../components/FilterBarSports";

function Women() {

  const womenShoes = shoes.filter((item) => item.category === "women");

  return (

    <div className="max-w-[1400px] mx-auto px-10 py-10">

      <p className="mb-6 text-sm">
        <Link to="/" className="text-black font-medium hover:underline">
          Home
        </Link>
        <span className="mx-2 text-gray-400">•</span>
        <span className="text-gray-500">Women</span>
      </p>


      <h1 className="text-4xl font-bold mb-8">
        WOMEN
      </h1>


      <FilterBarSports />


      <p className="font-semibold mt-6 mb-6">
        {womenShoes.length} PRODUCTS
      </p>


      <div className="grid grid-cols-4 gap-8">

        {womenShoes.map((item) => (

          <div key={item.id} className="cursor-pointer">

            <div className="bg-gray-100 h-[240px] flex items-center justify-center">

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

export default Women;