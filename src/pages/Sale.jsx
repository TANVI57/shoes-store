import { Link } from "react-router-dom";
import { shoes } from "../data/shoesData";
import { FaChevronDown } from "react-icons/fa";

function Sale() {

  const saleProducts = shoes.filter((item) => item.discount);

  return (

    <div className="max-w-[1400px] mx-auto px-10 py-10">

      {/* Breadcrumb */}

      <p className="mb-6 text-sm">
        <Link to="/" className="font-medium hover:underline">
          Home
        </Link>

        <span className="mx-2 text-gray-400">•</span>

        <span className="text-gray-500">
          SALE
        </span>
      </p>


      {/* Title */}

      <h1 className="text-3xl font-bold mb-6">
        SALE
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
        {saleProducts.length} PRODUCTS
      </p>


      {/* PRODUCTS GRID */}

      <div className="grid grid-cols-4 gap-8">

        {saleProducts.map((item) => (

          <div key={item.id} className="cursor-pointer relative">

            {/* DISCOUNT BADGE */}

            <div className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded">
              {item.discount}
            </div>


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

              <div className="text-right">

                <p className="font-bold">
                  ₹{item.price}
                </p>

                {item.oldPrice && (

                  <p className="text-gray-400 line-through text-sm">
                    ₹{item.oldPrice}
                  </p>

                )}

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Sale;