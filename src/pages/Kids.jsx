import { Link } from "react-router-dom";
import { kidsData } from "../data/kidsData";
import { shoes } from "../data/shoesData";
import { FaChevronDown } from "react-icons/fa";

function Kids() {

  return (

    <div className="max-w-[1400px] mx-auto px-10 py-10">

      {/* Breadcrumb */}

      <p className="mb-6 text-sm">
        <Link to="/" className="font-medium hover:underline">
          Home
        </Link>
        <span className="mx-2 text-gray-400">•</span>
        <span className="text-gray-500">Kids</span>
      </p>


      {/* Heading */}

      <div className="text-center mb-12">

        <h1 className="text-4xl font-bold mb-3">
          BE THE RECESS CHAMP
        </h1>

        <p className="text-gray-500">
          SHOP NEW SCHOOL STAPLES
        </p>

      </div>


      {/* CATEGORY CARDS */}

      <div className="grid grid-cols-5 gap-6 mb-16">

        {kidsData.map((item) => (

          <div
            key={item.id}
            className="relative cursor-pointer group overflow-hidden"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-full h-[300px] object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black bg-opacity-20"></div>

            <div className="absolute bottom-4 left-4 text-white font-bold text-sm tracking-wide">
              {item.name}
            </div>

          </div>

        ))}

      </div>


      {/* KIDS PRODUCT SECTION */}

      <h1 className="text-3xl font-bold mb-6">
        KIDS
      </h1>


      {/* FILTER BAR */}

      <div className="flex items-center gap-4 flex-wrap border-b pb-6">

        <button className="border px-4 py-2 flex items-center gap-2">
          Category <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Product Type <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Price <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Size <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Colour <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Activity Type <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Runner Type <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Gender <FaChevronDown size={12}/>
        </button>

        <button className="border px-4 py-2 flex items-center gap-2">
          Discount <FaChevronDown size={12}/>
        </button>

        {/* SORT */}

        <select className="border px-4 py-2 ml-auto">
          <option>Recommended</option>
          <option>Price Low To High</option>
          <option>Price High To Low</option>
        </select>

      </div>


      {/* PRODUCT COUNT */}

      <p className="font-semibold mt-6 mb-6">
        {shoes.length} PRODUCTS
      </p>


      {/* PRODUCTS GRID */}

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

export default Kids;