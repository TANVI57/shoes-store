import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { menuData } from "../data/menuData";
import { FaSearch, FaHeart, FaShoppingCart, FaUser, FaTimes } from "react-icons/fa";

function Navbar() {

  const [activeMenu, setActiveMenu] = useState(null);
  const [userMenu, setUserMenu] = useState(false);

  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setUserMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="bg-black text-white relative">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold">ShoesWale</h1>
        </Link>


        {/* Menu */}
        <div className="flex space-x-6 font-semibold">

          {Object.keys(menuData).map((menu) => (

            <div
              key={menu}
              onMouseEnter={() => setActiveMenu(menu)}
              onMouseLeave={() => setActiveMenu(null)}
              className="cursor-pointer"
            >

              <Link
                to={`/${menu}`}
                className="capitalize hover:text-gray-300"
              >
                {menu}
              </Link>

              {activeMenu === menu && (

                <div className="absolute left-0 top-16 w-full bg-white text-black shadow-lg p-10">

                  <div className="max-w-7xl mx-auto">

                    <h2 className="font-bold mb-4 text-xl">
                      {menuData[menu].title}
                    </h2>

                    <div className="grid grid-cols-4 gap-6">

                      {menuData[menu].items.map((item, index) => (

                        <p
                          key={index}
                          className="hover:text-gray-500 cursor-pointer"
                        >
                          {item}
                        </p>

                      ))}

                    </div>

                  </div>

                </div>

              )}

            </div>

          ))}

        </div>


        {/* Right Icons */}
        <div className="flex items-center space-x-6 relative" ref={menuRef}>

          {/* Search */}
          <div className="flex items-center border px-3 py-1 rounded">
            <FaSearch className="mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="bg-black outline-none text-white"
            />
          </div>

          <FaHeart className="cursor-pointer" />
          <FaShoppingCart className="cursor-pointer" />

          {/* User Icon */}
          <FaUser
            className="cursor-pointer"
            onClick={() => setUserMenu(!userMenu)}
          />

          {/* User Dropdown */}
          {userMenu && (

            <div className="absolute right-0 top-10 bg-white text-black w-72 shadow-lg rounded p-6">

              <div className="flex justify-end mb-2">
                <FaTimes
                  className="cursor-pointer text-gray-500 hover:text-black"
                  onClick={() => setUserMenu(false)}
                />
              </div>

              <ul className="space-y-4">

                <Link to="/account">
                  <li className="border-b pb-2 hover:text-gray-500">
                    My Account
                  </li>
                </Link>

                <li className="border-b pb-2 hover:text-gray-500">
                  Wishlist
                </li>

                <li className="border-b pb-2 hover:text-gray-500">
                  Check Order / Initiate Return
                </li>

              </ul>

              <Link to="/account">
                <button className="w-full bg-black text-white py-3 mt-4 font-semibold">
                  LOGIN
                </button>
              </Link>

              <Link to="/signup">
                <button className="w-full border py-3 mt-3 font-semibold">
                  JOIN US
                </button>
              </Link>

            </div>

          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;