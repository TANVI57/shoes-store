import { useState } from "react";
import { shoes } from "../data/shoesData";
import ShoeCard from "./ShoeCard";

function ProductFilters(){

 const [category,setCategory] = useState("all");

 const filteredShoes =
 category === "all"
 ? shoes
 : shoes.filter(shoe => shoe.category === category);

 return(
   <div>

    <div className="flex gap-6 justify-center mb-10">

      <button onClick={()=>setCategory("all")}>All</button>
      <button onClick={()=>setCategory("running")}>Running</button>
      <button onClick={()=>setCategory("training")}>Training</button>
      <button onClick={()=>setCategory("basketball")}>Basketball</button>

    </div>

    <div className="grid md:grid-cols-3 gap-8">

      {filteredShoes.map((shoe)=>(
        <ShoeCard key={shoe.id} shoe={shoe}/>
      ))}

    </div>

   </div>
 )
}

export default ProductFilters;