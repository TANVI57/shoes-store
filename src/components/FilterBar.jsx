import { useState } from "react";
import { FaChevronDown, FaTimes } from "react-icons/fa";

function FilterBar() {

  const [activeFilter, setActiveFilter] = useState(null);

  const toggleFilter = (filter) => {
    setActiveFilter(activeFilter === filter ? null : filter);
  };

  return (

    <div className="relative">

      {/* FILTER BUTTONS */}

      <div className="flex gap-4 flex-wrap mb-8">

        {[
          "category",
          "product",
          "price",
          "size",
          "color",
          "activity",
          "gender"
        ].map((filter) => (

          <button
            key={filter}
            onClick={() => toggleFilter(filter)}
            className="border px-4 py-2 flex items-center gap-2"
          >
            {filter}
            <FaChevronDown size={12} />
          </button>

        ))}

      </div>


      {/* CATEGORY FILTER */}

      {activeFilter === "category" && (

        <div className="absolute bg-white shadow-lg p-6 w-[260px]">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Category</h3>

            <FaTimes
              className="cursor-pointer"
              onClick={() => setActiveFilter(null)}
            />

          </div>

          <div className="space-y-3">

            <label className="flex gap-2">
              <input type="checkbox" /> Footwear
            </label>

            <label className="flex gap-2">
              <input type="checkbox" /> Apparel
            </label>

            <label className="flex gap-2">
              <input type="checkbox" /> Accessories
            </label>

          </div>

        </div>

      )}


      {/* PRODUCT TYPE */}

      {activeFilter === "product" && (

        <div className="absolute bg-white shadow-lg p-6 w-[280px] max-h-[300px] overflow-y-auto">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Product Type</h3>

            <FaTimes onClick={() => setActiveFilter(null)} />

          </div>

          {[
            "Backpacks",
            "Bags",
            "Belts",
            "Caps",
            "Casual Shoes",
            "Clothing",
            "Jackets",
            "Running Shoes"
          ].map((item, i) => (

            <label key={i} className="flex gap-2 mb-2">
              <input type="checkbox" />
              {item}
            </label>

          ))}

        </div>

      )}


      {/* PRICE */}

      {activeFilter === "price" && (

        <div className="absolute bg-white shadow-lg p-6 w-[320px]">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Price</h3>

            <FaTimes onClick={() => setActiveFilter(null)} />

          </div>

          <div className="flex gap-4 mb-4">

            <input
              type="number"
              placeholder="From"
              className="border p-2 w-full"
            />

            <input
              type="number"
              placeholder="To"
              className="border p-2 w-full"
            />

          </div>

          <button className="bg-black text-white px-6 py-2">
            APPLY
          </button>

        </div>

      )}


      {/* SIZE */}

      {activeFilter === "size" && (

        <div className="absolute bg-white shadow-lg p-6 w-[420px]">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Size</h3>

            <FaTimes onClick={() => setActiveFilter(null)} />

          </div>

          <div className="grid grid-cols-6 gap-2">

            {[
              "UK 3","UK 4","UK 5","UK 6","UK 7","UK 8",
              "UK 9","UK 10","UK 11","UK 12"
            ].map((size,i) => (

              <button
                key={i}
                className="border py-2 hover:bg-black hover:text-white"
              >
                {size}
              </button>

            ))}

          </div>

        </div>

      )}


      {/* COLOR */}

      {activeFilter === "color" && (

        <div className="absolute bg-white shadow-lg p-6 w-[420px]">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Colour</h3>

            <FaTimes onClick={() => setActiveFilter(null)} />

          </div>

          <div className="grid grid-cols-6 gap-4">

            {[
              "yellow",
              "black",
              "blue",
              "white",
              "green",
              "gray",
              "red",
              "brown"
            ].map((color,i) => (

              <div key={i} className="flex flex-col items-center">

                <div
                  className="w-8 h-8 rounded-full border"
                  style={{ backgroundColor: color }}
                ></div>

                <p className="text-xs mt-1 capitalize">{color}</p>

              </div>

            ))}

          </div>

        </div>

      )}


      {/* ACTIVITY */}

      {activeFilter === "activity" && (

        <div className="absolute bg-white shadow-lg p-6 w-[260px] max-h-[280px] overflow-y-auto">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Activity</h3>

            <FaTimes onClick={() => setActiveFilter(null)} />

          </div>

          {[
            "Training",
            "Running",
            "Football",
            "Basketball",
            "Gym",
            "Motorsport"
          ].map((item,i) => (

            <label key={i} className="flex gap-2 mb-2">
              <input type="checkbox" />
              {item}
            </label>

          ))}

        </div>

      )}


      {/* GENDER */}

      {activeFilter === "gender" && (

        <div className="absolute bg-white shadow-lg p-6 w-[220px]">

          <div className="flex justify-between mb-4">

            <h3 className="font-semibold">Gender</h3>

            <FaTimes onClick={() => setActiveFilter(null)} />

          </div>

          {["Male","Female","Unisex","Boys","Girls"].map((g,i)=> (

            <label key={i} className="flex gap-2 mb-2">
              <input type="checkbox"/>
              {g}
            </label>

          ))}

        </div>

      )}

    </div>

  );
}

export default FilterBar;