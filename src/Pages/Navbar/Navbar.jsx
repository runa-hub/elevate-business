import React, { use, useState } from "react";
import { Link, NavLink, useLoaderData } from "react-router";
import { AuthContext } from "../../Auth/AuthContext";

const Navbar = () => {
  const { logOut, user } = use(AuthContext);
  const handleLogOut = (event) => {
    event.preventDefault();
    logOut()
      .then((result) => console.log(result.user))
      .catch((err) => console.log(err.message));
  };
  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/movies"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
        >
          All Movies
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/addMovie"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
        >
          Add Movies
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/myCollection"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
        >
          My Collection
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
        >
          Profile
        </NavLink>
      </li>
      {/* <li>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive
              ? "text-white font-semibold border-b-2 border-primary pb-1"
              : "hover:text-primary transition"
          }
        >
          Products
        </NavLink>
      </li> */}
    </>
  );
  const data = useLoaderData();
  const [movies, setMovies] = useState(data);
  const [loading, setLoading] = useState(false);
  const handleScearch = (e) => {
    e.preventDefault();
    const scearchText = e.target.scearch.value;
    console.log(scearchText);
    setLoading(true);
    fetch(`http://localhost:3000/scearch?scearch=${scearchText}`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
        console.log("my scearch box", data);
      });
  };
  return (
    <div className="navbar  bg-gray-900 text-white shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
         
            <form onSubmit={handleScearch} className="mt-2 lg:hidden">
              <input
                type="search"
                name="scearch"
                placeholder="Search"
                className="input input-bordered w-full"
              />
            </form>
          </ul>
        </div>

        <a className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-red-700 to-red-900">
          Movie Master Pro
        </a>
      </div>

      <div className="navbar-center hidden lg:flex items-center space-x-4">
        <ul className="menu menu-horizontal px-1">{links}</ul>

       
        <form onSubmit={handleScearch} className="flex items-center ml-4">
          <input
            type="search"
            name="scearch"
            placeholder="Search"
            className="input input-bordered rounded-l-full"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-r-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800"
          >
            Search
          </button>
        </form>
      </div>

      <div className="navbar-end">
        {user ? (
          <button onClick={handleLogOut} className="btn btn-primary">
            Sign Out
          </button>
        ) : (
          <Link to="/auth/signIn">
            <button className="px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-red-500 via-red-700 to-red-900 hover:from-red-600 hover:to-red-800 shadow-lg transition duration-300">
              SignIn
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
