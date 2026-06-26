import { useState } from "react";
import logo1 from "../assets/images/logo11.png";

import {
  FaFacebook,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";


function Navbar() {

  const [open, setOpen] = useState(false);


  const scrollToSection = (sectionId) => {

    const section = document.getElementById(sectionId);


    if (section) {

      const navbarHeight = 90;


      const sectionPosition =
        section.getBoundingClientRect().top +
        window.pageYOffset -
        navbarHeight;


      window.scrollTo({

        top: sectionPosition,
        behavior: "smooth",

      });

    }

  };



  return (

    <nav className="bg-white shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">



        {/* Logo */}

        <div className="flex items-center">

          <img

            src={logo1}

            alt="HOUGV Logo"

            className="h-24 w-auto object-contain"

          />

        </div>





        {/* Right Side Menu */}

        <div className="flex items-right gap-6">



          {/* Navigation */}

          <ul className="flex items-right space-x-6">



            <li

              className="
              cursor-pointer 
              hover:text-blue-600
              "

              onClick={() => scrollToSection("home")}

            >

              Home

            </li>





            {/* About Dropdown */}

            <li

              className="
              relative 
              cursor-pointer
              "

              onMouseEnter={() => setOpen(true)}

              onMouseLeave={() => setOpen(false)}

            >


              <span

                className="
                hover:text-blue-600
                "

                onClick={() => scrollToSection("about")}

              >

                About

              </span>





              {open && (

                <ul className="
                absolute 
                top-8 
                left-0 
                bg-white 
                shadow-lg 
                rounded-md 
                w-56 
                py-2
                ">


                  <li

                    className="
                    px-4 
                    py-2 
                    hover:bg-gray-100 
                    cursor-pointer
                    "

                    onClick={() => scrollToSection("about")}

                  >

                    Company Overview

                  </li>





                  <li

                    className="
                    px-4 
                    py-2 
                    hover:bg-gray-100 
                    cursor-pointer
                    "

                    onClick={() => scrollToSection("leadership")}

                  >

                    Executive Leadership

                  </li>



                </ul>

              )}



            </li>







            <li

              className="
              cursor-pointer 
              hover:text-blue-600
              "

              onClick={() => scrollToSection("themes")}

            >

              Themes

            </li>







            <li

              className="
              cursor-pointer 
              hover:text-blue-600
              "

              onClick={() => scrollToSection("contact")}

            >

              Contact

            </li>



          </ul>









          {/* Social Icons */}

          <div className="
          flex 
          items-center 
          gap-2 
          text-2xl
          ">


            <a

              href="#"

              className="
              hover:text-blue-500 
              transition
              "

            >

              <FaFacebook />

            </a>





            <a

              href="#"

              className="
              hover:text-blue-500 
              transition
              "

            >

              <FaLinkedin />

            </a>





            <a

              href="#"

              className="
              hover:text-blue-500 
              transition
              "

            >

              <FaInstagram />

            </a>



          </div>



        </div>



      </div>


    </nav>

  );

}


export default Navbar;