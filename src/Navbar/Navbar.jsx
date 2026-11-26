import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="flex px-5 items-end absolute w-full inset-s-0 inset-e-0 md:text-lg gap-2 md:px-10 justify-between py-4 md:py-6 bg-transparent  font-medium text-blue-50 ">
        <div className="flex flex-col md:flex-row md:items-center  items-start justify-center gap-4 md:gap-3.5 md:justify-between ">
          <h2 className="font-extrabold text-2xl">TaskFlow</h2>
          <ul className="flex gap-2 md:gap-4 font-light">
            <li>
              <a
                href="#features"
                className="inline-block hover:text-blue-400 hover:translate-y-1 transition-transform transition-colors duration-300"
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                className="inline-block hover:text-blue-400 transition-colors duration-300 hover:translate-y-1 transition-transform"
              >
                Reviews
              </a>
            </li>
            <li>
              <a
                href="#plans"
                className="inline-block hover:text-blue-400 transition-colors duration-300 hover:translate-y-1 transition-transform"
              >
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <button className="w-25 md:w-auto bg-blue-400/75 px-6 py-2  rounded-3xl text-white shadow-lg shadow-white-500/40 hover:shadow-blue-400/60 hover:bg-blue-300 transition-all duration-300  ">
          Register
        </button>
      </nav>
    </>
  );
}

export default Navbar;
