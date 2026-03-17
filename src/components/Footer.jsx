import { footerData } from "../data/footerData";
import { FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-10 py-12">

        {/* Grid Columns */}
        <div className="grid md:grid-cols-6 gap-10">

          {footerData.map((section, index) => (

            <div key={index}>

              <h3 className="font-bold mb-4 text-sm">
                {section.title}
              </h3>

              {section.links.map((link, i) => (
                <p
                  key={i}
                  className="text-gray-400 text-sm mb-2 hover:text-white cursor-pointer"
                >
                  {link}
                </p>
              ))}

            </div>

          ))}

          {/* Follow Us */}
          <div>

            <h3 className="font-bold mb-4 text-sm">
              FOLLOW US
            </h3>

            <FaInstagram className="text-2xl cursor-pointer hover:text-gray-300"/>

          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-sm text-gray-400 flex flex-wrap justify-center gap-6">

          <span>Cookie Settings</span>
          <span>Privacy Policy</span>
          <span>Terms and Conditions</span>
          <span>Cookies</span>

        </div>

        <p className="text-center text-gray-500 text-xs mt-6">
          ©2026 Shoes Store Pvt Ltd
        </p>

      </div>

    </footer>
  );
}

export default Footer;