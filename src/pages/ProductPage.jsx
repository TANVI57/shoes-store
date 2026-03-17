import { useParams } from "react-router-dom";
import { shoes } from "../data/shoesData";

function ProductPage() {

  const { id } = useParams();

  const product = shoes.find((shoe) => shoe.id === Number(id));

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">

      {/* Product Image */}
      <div>
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-lg"
        />
      </div>

      {/* Product Details */}
      <div>

        <h1 className="text-3xl font-bold mb-4">
          {product.name}
        </h1>

        <p className="text-2xl text-gray-700 mb-6">
          ${product.price}
        </p>

        <p className="text-gray-600 mb-6">
          High quality running shoes designed for comfort and performance.
        </p>

        {/* Sizes */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Select Size</h3>

          <div className="flex gap-3">
            <button className="border px-4 py-2">7</button>
            <button className="border px-4 py-2">8</button>
            <button className="border px-4 py-2">9</button>
            <button className="border px-4 py-2">10</button>
          </div>
        </div>

        <button className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800">
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default ProductPage;