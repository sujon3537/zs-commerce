import Link from "next/link";
import Menu from "./Menu";
import Cart from "./Cart";
import SearchBar from "./SearchBar";

const Navbar = () => {
  return (
    <div className="bg-red-300 h-24">
      {/* Smaller Screen */}
      <div className="h-1/2 flex items-center relative">
        <h2 className="text-2xl font-black tracking-wide w-2/3 h-full px-5 flex items-center">
          <Link href="/">ZS Commerce</Link>
        </h2>
        <Cart />
        <Menu />
      </div>
      <SearchBar />
    </div>
  );
};

export default Navbar;
