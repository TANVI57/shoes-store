import { useState } from "react";
import { FaChevronDown, FaSlidersH, FaTimes } from "react-icons/fa";

function FilterBarSports() {

  const [active, setActive] = useState(null);

  const toggle = (name) => {
    setActive(active === name ? null : name);
  };

  return (

    <div className="relative">

      {/* FILTER BAR */}

      <div className="flex items-center gap-4 flex-wrap border-b pb-6">

        {/* FILTER ICON */}
        <div className="border px-3 py-2 cursor-pointer">
          <FaSlidersH />
        </div>

        <button onClick={() => toggle("category")} className="border px-4 py-2 flex gap-2 items-center">
          Category <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("product")} className="border px-4 py-2 flex gap-2 items-center">
          Product Type <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("price")} className="border px-4 py-2 flex gap-2 items-center">
          Price <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("size")} className="border px-4 py-2 flex gap-2 items-center">
          Size <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("colour")} className="border px-4 py-2 flex gap-2 items-center">
          Colour <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("activity")} className="border px-4 py-2 flex gap-2 items-center">
          Activity Type <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("runner")} className="border px-4 py-2 flex gap-2 items-center">
          Runner Type <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("gender")} className="border px-4 py-2 flex gap-2 items-center">
          Gender <FaChevronDown size={12} />
        </button>

        <button onClick={() => toggle("discount")} className="border px-4 py-2 flex gap-2 items-center">
          Discount <FaChevronDown size={12} />
        </button>

        {/* SORT */}

        <select className="border px-4 py-2 ml-auto">
          <option>Recommended</option>
          <option>Price Low To High</option>
          <option>Price High To Low</option>
          <option>Newest</option>
          <option>Top Sellers</option>
        </select>

      </div>



      {/* CATEGORY */}

      {active === "category" && (

        <div className="absolute bg-white shadow-lg p-6 w-[260px] mt-4">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Category</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          {["Footwear","Apparel","Accessories"].map((item,i)=>(
            <label key={i} className="flex gap-2 mb-2">
              <input type="checkbox"/>
              {item}
            </label>
          ))}

        </div>

      )}



      {/* SIZE */}

      {active === "size" && (

        <div className="absolute bg-white shadow-lg p-6 w-[420px] mt-4">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Size</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          <div className="grid grid-cols-6 gap-2">

            {["UK 6","UK 7","UK 8","UK 9","UK 10","UK 11"].map((size,i)=>(
              <button key={i} className="border py-2 hover:bg-black hover:text-white">
                {size}
              </button>
            ))}

          </div>

        </div>

      )}



      {/* COLOUR */}

      {active === "colour" && (

        <div className="absolute bg-white shadow-lg p-6 w-[420px] mt-4">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Colour</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          <div className="grid grid-cols-6 gap-4">

            {["yellow","black","blue","white","red","green"].map((color,i)=>(
              <div key={i} className="flex flex-col items-center">

                <div
                  className="w-8 h-8 rounded-full border"
                  style={{background:color}}
                />

                <p className="text-xs capitalize">{color}</p>

              </div>
            ))}

          </div>

        </div>

      )}



      {/* ACTIVITY TYPE */}

      {active === "activity" && (

        <div className="absolute bg-white shadow-lg p-6 w-[300px] mt-4 max-h-[320px] overflow-y-auto">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Activity Type</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          {[
            "Training",
            "Trail Running",
            "Track & Field",
            "Studio",
            "Running",
            "Padel-Tennis",
            "Motorsport",
            "Indoor",
            "Golf",
            "Football",
            "Cricket"
          ].map((item,i)=>(
            <label key={i} className="flex gap-2 mb-2">
              <input type="checkbox"/>
              {item}
            </label>
          ))}

        </div>

      )}



      {/* RUNNER TYPE */}

      {active === "runner" && (

        <div className="absolute bg-white shadow-lg p-6 w-[260px] mt-4">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Runner Type</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          {["Frequent","Casual","Competitive"].map((item,i)=>(
            <label key={i} className="flex gap-2 mb-2">
              <input type="checkbox"/>
              {item}
            </label>
          ))}

        </div>

      )}



      {/* PRICE */}

      {active === "price" && (

        <div className="absolute bg-white shadow-lg p-6 w-[360px] mt-4">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Price</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          <div className="flex gap-4 mb-4">

            <input
              type="text"
              placeholder="From ₹"
              className="border p-2 w-full"
            />

            <input
              type="text"
              placeholder="To ₹"
              className="border p-2 w-full"
            />

          </div>

          <button className="bg-black text-white px-6 py-2">
            Apply
          </button>

        </div>

      )}



      {/* DISCOUNT */}

      {active === "discount" && (

        <div className="absolute bg-white shadow-lg p-6 w-[260px] mt-4">

          <div className="flex justify-between mb-4">
            <h3 className="font-semibold">Discount</h3>
            <FaTimes onClick={() => setActive(null)} className="cursor-pointer"/>
          </div>

          {[
            "10% & above",
            "20% & above",
            "30% & above",
            "40% & above",
            "50% & above"
          ].map((item,i)=>(

            <label key={i} className="flex gap-2 mb-3">

              <input type="radio" name="discount"/>
              {item}

            </label>

          ))}

        </div>

      )}

    </div>
  );
}

export default FilterBarSports;