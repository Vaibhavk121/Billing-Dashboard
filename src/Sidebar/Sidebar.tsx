import Account from "../../public/Navbar/Account";
import Bookmark from "../../public/Navbar/Bookmark";
import Cart from "../../public/Navbar/Cart";
import Gift from "../../public/Navbar/Gift";
import Graph from "../../public/Navbar/Graph";
import Home from "../../public/Navbar/Home";
import Search from "../../public/Navbar/Search";
import Nav from "../../public/Navbar/Nav";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getLinkStyle = (path: string) => {
    const isActive = location.pathname === path;
    return `cursor-pointer p-1 rounded-lg transition-all duration-300 
    hover:bg-white hover:bg-opacity-5 
    ${isActive ? 'bg-white bg-opacity-5 shadow-lg transform scale-110' : ''}`;
  };

  return (
    <div className="flex absolute w-1/10 h-full left-0 bg-[#FF8901] justify-center">
      <h1 className="text-white text-3xl pt-5">mart</h1>

      <div className="flex flex-col gap-3 mt-10 justify-center items-center ml-[-50px]">
        <div 
          onClick={() => navigate('/dashboard')} 
          className={getLinkStyle('/dashboard')}
        >
          <Home />
        </div>
        <div 
          onClick={() => navigate('/orders')} 
          className={getLinkStyle('/orders')}
        >
          <Nav />
        </div>
        <div 
          onClick={() => navigate('/products')} 
          className={getLinkStyle('/products')}
        >
          <Cart />
        </div>
        <div className="hover:bg-white hover:bg-opacity-5 p-2 rounded-lg transition-all duration-300">
          <Account />
        </div>
        <div className="hover:bg-white hover:bg-opacity-5 p-2 rounded-lg transition-all duration-300">
          <Graph />
        </div>
        <div className="hover:bg-white hover:bg-opacity-5 p-2 rounded-lg transition-all duration-300">
          <Search />
        </div>
        <div className="hover:bg-white hover:bg-opacity-5 p-2 rounded-lg transition-all duration-300">
          <Bookmark />
        </div>
        <div className="hover:bg-white hover:bg-opacity-5 p-2 rounded-lg transition-all duration-300">
          <Gift />
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
