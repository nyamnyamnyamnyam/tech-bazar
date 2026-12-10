import React from "react";
import { NavLink, useNavigate } from "react-router";
import { GrTechnology } from "react-icons/gr";
import { FiLogIn } from "react-icons/fi";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { IoLogOut } from "react-icons/io5";
export const Header = () => {
  const { user, logoutUser, isLoggedIn } = useContext(UserContext);
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logoutUser()
    navigate('/')
  }

  const navLinkClass = ({ isActive }) =>
    `btn btn-ghost gap-2 text-base ${isActive ? "btn-active text-primary" : ""}`;

  return (
    <header className="sticky top-0 z-50 bg-base-100/90 backdrop-blur border-b border-base-300">
      <nav className="navbar max-w-7xl mx-auto px-4">
        <div className="flex-1">
          <NavLink
            to="/"
            className="flex items-center gap-2 text-2xl font-bold text-primary"
          >
            <GrTechnology className="text-3xl" />
            Techbazar
          </NavLink>
        </div>
        <div className="flex-none flex items-center gap-2">
          <NavLink className={navLinkClass} to="/products">
            Termékek
          </NavLink>
          {isLoggedIn &&
            <NavLink className={navLinkClass} to="/add-product">
              Hirdetés Feladása
            </NavLink>
          }
          

          {isLoggedIn ? (
            <>
              <NavLink to="/profile" title={user?.displayName} className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  src={user?.photoURL}
                  alt="user"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </NavLink>
              <button onClick={handleLogout} className={navLinkClass({ isActive: false })}>
                <IoLogOut />
              </button>
            </>
          ) : (
            <NavLink to="/login" className={navLinkClass}>
              <FiLogIn />
              Belépés
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
};
