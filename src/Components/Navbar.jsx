import { useEffect, useState } from "react"
import SvgComponent from "../assets/svg/Logo";
import { Link, Events, scrollSpy } from "react-scroll";
import React from "react";

export default function Navbar() {

  const [paddingNav, setpaddingNav] = useState("p-3");
  const [sideBarModel, setsideBarModel] = useState(false);
  React.useEffect(() => {
    Events.scrollEvent.register("begin", () => {});
    Events.scrollEvent.register("end", () => {});
    scrollSpy.update();
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      console.log(window.scrollY);
      if (window.scrollY > 25) {
        setpaddingNav("p-4")
      }
      else {
        setpaddingNav("p-2")
      }
    }
     
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll",handleScroll);
   
  }, []);
 
  const handleOpen = () => {
    setsideBarModel(true);
  }
    const handleClose = () => {
      setsideBarModel(false);
    };
  return (
    <div
      className={`bg-white shadow-2xl ${paddingNav} flex items-center lg:justify-around  fixed top-0 z-50 w-full justify-between transition-all duration-150`}>
      <div className="left md:ml-10  ">
        <div className="logo flex items-center gap-2">
          <SvgComponent />
          <h3>fanatic</h3>
        </div>
      </div>

      <div className="middle hidden lg:block">
        <ul className="flex items-center gap-4">
          <li>
            <Link
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-50}
              className="cursor-pointer  hover:text-[#7620FF]  "
              to="Home">
              Home
            </Link>
          </li>
          <li>
            <Link
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-50}
              className="cursor-pointer  hover:text-[#7620FF]  "
              to="Services">
              Services
            </Link>
          </li>
          <li>
            <Link
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-50}
              className="cursor-pointer  hover:text-[#7620FF]  "
              to="Projects">
              Projects
            </Link>
          </li>
          <li>
            <Link
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-50}
              className="cursor-pointer  hover:text-[#7620FF]  "
              to="Blog">
              Blog
            </Link>
          </li>
          <li>
            <Link
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-50}
              className="cursor-pointer  hover:text-[#7620FF]  "
              to="Pricing">
              Pricing
            </Link>
          </li>
          <li>
            <Link
              activeClass="active"
              spy={true}
              smooth={true}
              offset={-50}
              className="cursor-pointer  hover:text-[#7620FF]  "
              to="Contact">
              Contact
            </Link>
          </li>
        </ul>
      </div>
      <div className="right hidden lg:block">
        <ul className="flex items-center gap-4">
          <span>Log In</span>
          <button className="rounded-2xl cursor-pointer  hover:text-[#7620ff] bg-[#F5F5F5] px-4 py-2">
            Get Started
          </button>
        </ul>
      </div>
      <button
        onClick={handleOpen}
        className="openSideBar  cursor-pointer   lg:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={28}
          height={22}
          viewBox="0 0 28 22">
          <path
            data-name="Line 5"
            fill="none"
            stroke="#0b093b"
            strokeLinecap="round"
            strokeWidth={2}
            d="M1 1h26"
          />
          <path
            data-name="Line 6"
            fill="none"
            stroke="#0b093b"
            strokeLinecap="round"
            strokeWidth={2}
            d="M1 11h26"
          />
          <path
            data-name="Line 7"
            fill="none"
            stroke="#0b093b"
            strokeLinecap="round"
            strokeWidth={2}
            d="M1 21h26"
          />
        </svg>
      </button>
      {sideBarModel && (
        <div className="sideBarMob  opacity-100  absolute left-0 right-0  top-[65px] min-h-screen bg-[#3c3a628e]">
          <div className="absolute text-white w-full  sm:max-w-[100%] sm:w-[400px] right-0 top-[-45px] h-full  bg-[#0B093B] p-4">
            <div className="flex justify-between">
              <div className="logo flex items-center gap-2">
                <SvgComponent />
                <h3>fanatic</h3>
              </div>
              <button
                onClick={handleClose}
                className="close cursor-pointer transition-all duration-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="23.335"
                  height="23.335">
                  <g data-name="Group 99" fill="#fff">
                    <path
                      data-name="Rectangle 58"
                      d="M21.213 0l2.121 2.121L2.121 23.335 0 21.213z"
                    />
                    <path
                      data-name="Rectangle 59"
                      d="M23.334 21.213l-2.121 2.121L-.001 2.121 2.121 0z"
                    />
                  </g>
                </svg>
              </button>
            </div>
            <ul className="flex mt-5 flex-col items-center gap-4">
              <li className="my-2">
                <Link
                onClick={handleClose}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-50}
                  className="cursor-pointer  text-[#7620FF]  "
                  to="Home">
                  Home
                </Link>
              </li>
              <li className="my-2">
                <Link
                onClick={handleClose}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-50}
                  className="cursor-pointer  hover:text-[#7620FF]  "
                  to="Services">
                  Services
                </Link>
              </li>
              <li className="my-2">
                <Link
                onClick={handleClose}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-50}
                  className="cursor-pointer  hover:text-[#7620FF]  "
                  to="Projects">
                  Projects
                </Link>
              </li>
              <li className="my-2">
                <Link
                onClick={handleClose}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-50}
                  className="cursor-pointer  hover:text-[#7620FF]  "
                  to="Blog">
                  Blog
                </Link>
              </li>
              <li className="my-2">
                <Link
                onClick={handleClose}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-50}
                  className="cursor-pointer  hover:text-[#7620FF]  "
                  to="Pricing">
                  Pricing
                </Link>
              </li>
              <li className="my-2">
                <Link
                onClick={handleClose}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  offset={-50}
                  className="cursor-pointer  hover:text-[#7620FF]  "
                  to="Contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
