import { useParams } from "react-router-dom";
import { shoes } from "../data/shoesData";
import ShoeCard from "../components/ShoeCard";

function Products() {

  const { category } = useParams();

  const filteredShoes = shoes.filter(
    (shoe) => shoe.category === category
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-4xl font-bold mb-10 capitalize">
        {category}
      </h1>

      <div className="grid md:grid-cols-4 gap-8">

        {filteredShoes.map((shoe) => (
          <ShoeCard key={shoe.id} shoe={shoe} />
        ))}

      </div>

    </div>
  );
}

export default Products;