import { useState } from "react";
import { shoes } from "../data/shoesData";
import { sports } from "../data/sportsData";
import ShoeCard from "../components/ShoeCard";
import { motion } from "framer-motion";

function Home() {

  const [category, setCategory] = useState("all");

  const filteredShoes =
    category === "all"
      ? shoes
      : shoes.filter((shoe) => shoe.category === category);

  return (
    <div className="max-w-7xl mx-auto px-6">

      {/* HERO BANNER */}
      <section className="my-10">

        <div className="bg-gradient-to-r from-pink-300 to-purple-200 rounded-xl flex items-center justify-between px-10 py-16">

          <img
            src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
            alt="Venus Pack"
            className="w-[420px] object-contain"
          />

          <div className="text-right">

            <h2 className="text-5xl font-bold mb-4">
              VENUS PACK
            </h2>

            <p className="text-xl text-gray-700 mb-6 tracking-wide">
              FUSION OF BALLETCORE AND SOFT ROMANCE
            </p>

            <button className="bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800">
              SHOP NOW
            </button>

          </div>

        </div>

      </section>


      {/* SPORTS CATEGORY */}
      <section className="text-center py-16">

        <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
          SELECT YOUR SPORT, FIND YOUR GEAR
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          Discover the best shoes for every sport
        </p>

      </section>


      <section className="flex gap-8 overflow-x-auto pb-16">

        {sports.map((sport) => (

          <motion.div
            key={sport.id}
            whileHover={{ scale: 1.05 }}
            className="min-w-[260px] cursor-pointer group"
          >

            <div className="overflow-hidden rounded-lg">

              <img
                src={sport.image}
                alt={sport.name}
                className="h-[320px] w-full object-cover"
              />

            </div>

            <h3 className="mt-4 text-center font-semibold text-lg hover:underline">
              {sport.name}
            </h3>

          </motion.div>

        ))}

      </section>


      {/* CLASSICS ADVERTISEMENT */}
      <section className="py-20">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">
            CLASSICS
          </h2>

          <p className="text-gray-600 mt-2 tracking-widest">
            STAPLES OF THE SEASON
          </p>

        </div>


        <div className="grid md:grid-cols-3 gap-8">

          <motion.div whileHover={{ scale: 1.05 }} className="relative overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
              className="h-[420px] w-full object-cover"
            />

            <div className="absolute bottom-6 left-6 text-white font-bold text-xl">
              SHOP SPEEDCAT
            </div>

          </motion.div>


          <motion.div whileHover={{ scale: 1.05 }} className="relative overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1608231387042-66d1773070a5"
              className="h-[420px] w-full object-cover"
            />

            <div className="absolute bottom-6 left-6 text-white font-bold text-xl">
              SHOP PALERMO
            </div>

          </motion.div>


          <motion.div whileHover={{ scale: 1.05 }} className="relative overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb"
              className="h-[420px] w-full object-cover"
            />

            <div className="absolute bottom-6 left-6 text-white font-bold text-xl">
              SHOP SUEDE
            </div>

          </motion.div>

        </div>

      </section>


      {/* PRODUCT FILTERS */}
      <section className="py-16">

        <h2 className="text-3xl font-bold mb-10 text-center">
          Trending Shoes
        </h2>


        <div className="flex justify-center gap-6 mb-10">

          <button onClick={() => setCategory("all")} className="border px-4 py-2">
            All
          </button>

          <button onClick={() => setCategory("running")} className="border px-4 py-2">
            Running
          </button>

          <button onClick={() => setCategory("training")} className="border px-4 py-2">
            Training
          </button>

          <button onClick={() => setCategory("basketball")} className="border px-4 py-2">
            Basketball
          </button>

        </div>


        <div className="grid md:grid-cols-3 gap-8">

          {filteredShoes.map((shoe) => (
            <motion.div
              key={shoe.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ShoeCard shoe={shoe} />
            </motion.div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;