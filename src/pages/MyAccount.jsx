import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function MyAccount() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white shadow-lg rounded-lg p-10 w-full max-w-xl">

        {/* Header */}
        <div className="flex items-center mb-8">

          <FaArrowLeft
            className="text-xl mr-6 cursor-pointer"
            onClick={() => navigate("/")}
          />

          <h1 className="text-4xl font-bold">
            My account
          </h1>

        </div>

        <h2 className="text-center text-lg font-semibold mb-8">
          Login / Join Us
        </h2>

        {/* Phone */}
        <div className="mb-6">

          <label className="block text-sm font-semibold mb-2">
            PHONE *
          </label>

          <input
            type="text"
            placeholder="+91"
            className="w-full border px-4 py-3 rounded outline-none"
          />

        </div>

        {/* OTP Button */}
        <button className="w-full bg-gray-400 text-white py-3 rounded font-semibold">
          GET OTP
        </button>

        <p className="text-center text-gray-600 mt-6">
          An OTP will be sent to your mobile number for verification
        </p>

        <div className="flex justify-between mt-10 text-sm font-semibold">

          <button className="underline">
            LOGIN WITH EMAIL AND PASSWORD
          </button>

          <button className="underline">
            LOGIN WITH PHONE AND PASSWORD
          </button>

        </div>

      </div>

    </div>
  );
}

export default MyAccount;