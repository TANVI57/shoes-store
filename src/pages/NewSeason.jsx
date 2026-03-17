import { useState } from "react";
import { shoes } from "../data/shoesData";
import FilterBar from "../components/FilterBar";
import { Link } from "react-router-dom";
function NewSeason() {

    const [sort, setSort] = useState("Recommended");

    return (

        <div className="max-w-[1400px] mx-auto px-10 py-10">

            {/* Breadcrumb */}
            <p className="mb-6 text-sm">

                <Link
                    to="/"
                    className="text-black font-medium hover:underline"
                >
                    Home
                </Link>

                <span className="mx-2 text-gray-400">•</span>

                <span className="text-gray-500">
                    NEW SEASON
                </span>

            </p>


            {/* Title */}
            <h1 className="text-4xl font-bold mb-10">
                NEW SEASON
            </h1>


            {/* FILTER BAR */}
            <div className="flex justify-between items-start mb-10">

                {/* Left Filters */}
                <FilterBar />

                {/* Sort Dropdown */}
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="border px-4 py-2 rounded"
                >
                    <option>Recommended</option>
                    <option>Price Low To High</option>
                    <option>Price High To Low</option>
                    <option>New Arrivals</option>
                    <option>Top Sellers</option>
                </select>

            </div>


            {/* Product Count */}
            <p className="font-semibold mb-8">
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

export default NewSeason;