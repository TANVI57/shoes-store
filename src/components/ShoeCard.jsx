import { Link } from "react-router-dom";

function ShoeCard({ shoe }) {
  return (
    <div className="border rounded-xl shadow-lg p-4 hover:shadow-xl transition">

      <img
        src={shoe.image}
        alt={shoe.name}
        className="w-full h-48 object-cover rounded-lg"
      />

      <h2 className="text-xl font-semibold mt-3">
        {shoe.name}
      </h2>

      <p className="text-gray-600">
        ${shoe.price}
      </p>

      <Link
        to={`/product/${shoe.id}`}
        className="text-blue-500 hover:underline"
      >
        View Details
      </Link>

    </div>
  );
}

export default ShoeCard;