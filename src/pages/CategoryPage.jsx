import { shoes } from "../data/shoesData";
import ShoeCard from "../components/ShoeCard";

function CategoryPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Men Shoes
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        {shoes.map((shoe) => (
          <ShoeCard key={shoe.id} shoe={shoe} />
        ))}
      </div>

    </div>
  );
}

export default CategoryPage;