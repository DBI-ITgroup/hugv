import {
  FaPhone,
  FaMapMarkerAlt,
  FaEnvelope,
  FaFacebook,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-blue-500 mb-4">
              HUGV
            </h3>

            <p className="text-gray-300 leading-relaxed">
              House of Ubuntu Global Village (HUGV) is committed to advancing
              innovation, culture, enterprise, sport, and media through Ubuntu
              values and sustainable community development.
            </p>
          </div>


          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Contact Us
            </h4>

            <div className="space-y-4 text-gray-300">

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-500 mt-1" />
                <span>
                  5102 Polar Park,
                  <br />
                  Mlungisi Location,
                  <br />
                  Queenstown, 5320
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaPhone className="text-blue-500" />
                <span>+351 968 670 592<br />+27 78 293 3649</span> 
            
              </div>

              {/* <div className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" />
                <span>info@hougv.org</span>
              </div> */}

            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-3 text-gray-300">
              <li>
                <a href="#home" className="hover:text-blue-500">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-blue-500">
                  About Us
                </a>
              </li>

              <li>
                <a href="#leadership" className="hover:text-blue-500">
                  Leadership
                </a>
              </li>

              <li>
                <a href="#themes" className="hover:text-blue-500">
                  Themes
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-blue-500">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Follow Us
            </h4>

            <p className="text-gray-300 mb-5">
              Stay connected and follow our initiatives.
            </p>

            <div className="flex gap-4 text-2xl">
              <a
                href="#"
                className="hover:text-blue-500 transition"
              >
                <FaFacebook />
              </a>

              <a
                href="#"
                className="hover:text-blue-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="hover:text-blue-500 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-gray-400">
          © {new Date().getFullYear()} House of Ubuntu Global Village (HUGV).
          All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;