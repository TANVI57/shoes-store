import { useState } from "react";
import { FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

function Signup() {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white shadow-lg rounded-lg p-10 w-full max-w-xl">

        {/* Header */}
        <div className="flex items-center mb-8">

          <Link to="/account">
            <FaArrowLeft className="text-xl mr-6 cursor-pointer" />
          </Link>

          <h1 className="text-3xl font-semibold">
            Join Us
          </h1>

        </div>

        <form className="space-y-6">

          {/* First Name */}
          <div>
            <label className="font-semibold text-sm">
              FIRST NAME *
            </label>

            <input
              type="text"
              placeholder="First Name"
              className="w-full border px-4 py-3 mt-2 rounded outline-none"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="font-semibold text-sm">
              LAST NAME *
            </label>

            <input
              type="text"
              placeholder="Last Name"
              className="w-full border px-4 py-3 mt-2 rounded outline-none"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="font-semibold text-sm">
              PHONE *
            </label>

            <input
              type="text"
              placeholder="Phone"
              className="w-full border px-4 py-3 mt-2 rounded outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold text-sm">
              EMAIL *
            </label>

            <input
              type="email"
              placeholder="Email"
              className="w-full border px-4 py-3 mt-2 rounded outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="font-semibold text-sm">
              PASSWORD *
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border px-4 py-3 mt-2 rounded outline-none"
              />

              <div
                className="absolute right-4 top-6 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </div>

            </div>

          </div>

          <button className="w-full bg-black text-white py-3 mt-6 rounded font-semibold">
            SIGN UP
          </button>

        </form>

      </div>

    </div>
  );
}

export default Signup;