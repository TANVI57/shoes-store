import { useParams } from "react-router-dom";
import { useState } from "react";
import { shoes } from "../data/shoesData";

function ProductDetails() {

  const { id } = useParams();

  const shoe = shoes.find((item) => item.id === parseInt(id));

  const similarShoes = shoes.filter(
    (item) => item.id !== shoe.id
  );

  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  return (
    <>
      {/* PRODUCT SECTION */}

      <div className="max-w-7xl mx-auto px-10 py-10 grid md:grid-cols-2 gap-16">

        {/* LEFT SIDE */}
        <div>

          {/* PRODUCT IMAGE */}
          <img
            src={shoe.image}
            alt={shoe.name}
            className="w-full rounded-lg"
          />

          {/* DESCRIPTION SECTION */}
          <div className="mt-10">

            <h2 className="text-xl font-semibold mb-3">
              Description
            </h2>

            <p className="text-gray-700 leading-7">
              Straight from the archives, it’s the PUMA Palermo.
              Combining comfort with style, this classic terrace
              shoe builds on PUMA’s heritage design with modern
              materials and timeless appeal.
            </p>

            <ul className="list-disc ml-6 mt-4 text-gray-700 space-y-1">
              <li>Style: 402692_06</li>
              <li>Color: Alpine Snow-Desert Dust-Gum</li>
            </ul>

            <p
              onClick={() => setShowDescription(true)}
              className="underline font-semibold mt-4 cursor-pointer"
            >
              READ MORE
            </p>


            {/* SHIPPING SECTION */}
            <div className="mt-10">

              <h2 className="text-xl font-semibold mb-3">
                Shipping and Returns
              </h2>

              <p className="text-gray-700 leading-7">
                Free return on all qualifying orders within 10 days
                of your order delivery date. Visit our
                <span className="underline cursor-pointer">
                  {" "}Return Policy{" "}
                </span>
                for more information.
              </p>

              <p className="text-gray-700 leading-7 mt-4">
                For any queries, please contact Customer Service on
                email at
                <span className="underline">
                  {" "}customercareindia@puma.com{" "}
                </span>
                , or send us a "Hi" on WhatsApp at
                <span className="underline">
                  {" "}8792968173
                </span>.
              </p>

            </div>

          </div>

        </div>


        {/* RIGHT DETAILS */}
        <div>

          <h1 className="text-4xl font-bold">
            {shoe.name}
          </h1>

          <p className="text-2xl font-semibold mt-3">
            ₹{shoe.price}
          </p>

          <p className="text-gray-500 text-sm">
            Prices include GST
          </p>

          {/* COLOR */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">
              Color
            </h3>

            <div className="flex gap-3">
              <img
                src={shoe.image}
                alt=""
                className="w-16 border rounded cursor-pointer"
              />
              <img
                src={shoe.image}
                alt=""
                className="w-16 border rounded cursor-pointer"
              />
            </div>
          </div>

          {/* OFFER */}
          <p className="text-red-600 font-semibold mt-6">
            Extra 15% off at checkout
          </p>

          {/* SIZE */}
          <div className="mt-6">

            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">
                Size
              </h3>

              <button
                onClick={() => setShowSizeGuide(true)}
                className="text-sm underline text-gray-600"
              >
                Size Guide
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3">

              <button className="border py-2 hover:bg-black hover:text-white">
                UK 6
              </button>

              <button className="border py-2 hover:bg-black hover:text-white">
                UK 7
              </button>

              <button className="border py-2 hover:bg-black hover:text-white">
                UK 8
              </button>

              <button className="border py-2 hover:bg-black hover:text-white">
                UK 9
              </button>

              <button className="border py-2 hover:bg-black hover:text-white">
                UK 10
              </button>

              <button className="border py-2 hover:bg-black hover:text-white">
                UK 11
              </button>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-8">

            <button className="border px-4 py-3 text-xl">
              ❤️
            </button>

            <button className="bg-black text-white px-10 py-3 w-full hover:bg-gray-800">
              ADD TO CART
            </button>

          </div>

        </div>

      </div>



      {/* SIZE GUIDE MODAL */}
      {showSizeGuide && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">

          <div className="bg-white w-[800px] p-8 rounded-lg relative">

            <button
              onClick={() => setShowSizeGuide(false)}
              className="absolute top-4 right-4 text-2xl"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-6">
              International Size Conversions
            </h2>

            <table className="w-full border">

              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-3">UK</th>
                  <th className="border p-3">EU</th>
                  <th className="border p-3">US</th>
                  <th className="border p-3">CM</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td className="border p-2">5</td>
                  <td className="border p-2">36</td>
                  <td className="border p-2">6</td>
                  <td className="border p-2">23.5</td>
                </tr>
                <tr>
                  <td className="border p-2">6</td>
                  <td className="border p-2">38</td>
                  <td className="border p-2">7</td>
                  <td className="border p-2">24.5</td>
                </tr>

                <tr>
                  <td className="border p-2">7</td>
                  <td className="border p-2">40</td>
                  <td className="border p-2">8</td>
                  <td className="border p-2">25.4</td>
                </tr>

                <tr>
                  <td className="border p-2">8</td>
                  <td className="border p-2">42</td>
                  <td className="border p-2">9</td>
                  <td className="border p-2">26.2</td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      )}
      {showDescription && (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">

          <div className="bg-white w-[900px] p-10 rounded-lg relative">

            <button
              onClick={() => setShowDescription(false)}
              className="absolute top-4 right-6 text-2xl"
            >
              ✕
            </button>


            {/* PRODUCT STORY */}

            <h2 className="text-2xl font-bold mb-4">
              PRODUCT STORY
            </h2>

            <p className="text-gray-700 leading-7 mb-8">
              Straight from the archives, it's the PUMA Palermo. Combining comfort with style,
              this classic terrace shoe builds on PUMA’s heritage within football, while appealing
              to today’s sneakerheads and fashion mavens. This execution features a leather base
              with a suede Formstrip and overlays. Designed for effortless versatility, it's the
              perfect blend of retro style and modern appeal that complements any outfit.
            </p>


            <div className="grid grid-cols-2 gap-12">

              {/* FEATURES */}

              <div>

                <h3 className="text-xl font-semibold mb-3">
                  FEATURES & BENEFITS
                </h3>

                <ul className="list-disc ml-6 text-gray-700 space-y-2">
                  <li>ORTHOLITE®: Provides step-in comfort and long-lasting cushioning</li>
                </ul>

              </div>


              {/* DETAILS */}

              <div>

                <h3 className="text-xl font-semibold mb-3">
                  DETAILS
                </h3>

                <ul className="list-disc ml-6 text-gray-700 space-y-2">
                  <li>Leather base</li>
                  <li>Suede Formstrip, T-toe and heel overlay</li>
                  <li>Synthetic tongue, eyestay and quarter panel underlay</li>
                  <li>Debossed PUMA branding on tongue</li>
                  <li>Printed PUMA branding on quarter panel flap</li>
                  <li>Screen printed PUMA branding on FOT</li>
                </ul>

              </div>

            </div>


            {/* MATERIAL */}

            <div className="mt-10 grid grid-cols-2 gap-12">

              <div>

                <h3 className="text-xl font-semibold mb-3">
                  MATERIAL INFORMATION
                </h3>

                <ul className="list-disc ml-6 text-gray-700 space-y-2">
                  <li>Outsole: 100% Rubber</li>
                  <li>Upper: 97.45% Leather, 2.55% Synthetic</li>
                  <li>Lining: 100% Synthetic</li>
                </ul>

              </div>

              <div>

                <h3 className="text-xl font-semibold mb-3">
                  MANUFACTURER'S ADDRESS
                </h3>

                <p className="text-gray-700 leading-7">
                  CALSEA FOOTWEAR PRIVATE LIMITED <br />
                  FINWA <br />
                  Survey No.: 95, Door No./Plot No.: 95/1 <br />
                  Poondi Village
                </p>

              </div>

            </div>

          </div>

        </div>

      )}


      {/* SEE SIMILAR SECTION */}
      <div className="max-w-[1400px] mx-auto px-10 mt-20 mb-20">

        <h2 className="text-2xl font-bold mb-10 tracking-wide">
          SEE SIMILAR
        </h2>

        <div className="flex gap-10 overflow-x-auto pb-6">

          {similarShoes.map((item) => (

            <div
              key={item.id}
              className="min-w-[320px] relative cursor-pointer"
            >

              <div className="bg-gray-100 h-[240px] flex items-center justify-center rounded-lg">

                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-[180px]"
                />

              </div>

              <div className="mt-4 flex justify-between">

                <h3 className="text-sm font-semibold w-[70%] leading-5">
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

    </>
  );
}

export default ProductDetails;