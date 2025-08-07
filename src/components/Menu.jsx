"use client";
import { useState } from "react";
import { Menu as MenuIcon } from "lucide-react";
import Link from "next/link";

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const [shopOpen, setShopOpen] = useState(true);
  const [discoverOpen, setDiscoverOpen] = useState(false);

  const handleShopMenu = () => {
    setShopOpen((prev) => !prev);
    setDiscoverOpen((prev) => !prev);
  };
  const handleDiscoverMenu = () => {
    setDiscoverOpen((prev) => !prev);
    setShopOpen((prev) => !prev);
  };

  const shopMenuItems = [
    { name: "New In", link: "#" },
    { name: "Gifts", link: "#" },
    { name: "Online Exclusives", link: "#" },
    { name: "Luxury Pens", link: "#" },
    { name: "Refills & Stationery", link: "#" },
    { name: "Bags", link: "#" },
    { name: "Travel & Luggage", link: "#" },
    { name: "Accessories", link: "#" },
    { name: "Watches", link: "#" },
    { name: "Smartwatches", link: "#" },
    { name: "Headphones", link: "#" },
    { name: "Fragrances", link: "#" },
  ];

  const discoverMenuItems = [
    { name: "Montblanc x Ferrari", link: "#" },
    { name: "About Montblanc", link: "#" },
    { name: "Montblanc Heritage", link: "#" },
    { name: "Bespoke Nib Service", link: "#" },
    { name: "Fine Watchmaking", link: "#" },
    { name: "Sustainability", link: "#" },
    { name: "Craftsmanship", link: "#" },
    { name: "Care & Services", link: "#" },
    { name: "Corporate Gifts", link: "#" },
    { name: "Creative Writing Courses", link: "#" },
    { name: "MONTBLANC HAUS", link: "#" },
  ];

  return (
    <div className="w-1/6 h-full flex items-center justify-center border-l-1 border-black">
      <MenuIcon
        className="cursor-pointer"
        onClick={() => setMenuOpen((prev) => !prev)}
      />
      {menuOpen && (
        <div className="absolute left-0 top-full w-full bg-red-400 z-10 border-t-1 border-black">
          <div className="divide-x-1 divide-black">
            <button
              onClick={handleShopMenu}
              className="w-1/2 p-3 cursor-pointer"
            >
              <span
                className={
                  shopOpen &&
                  `relative before:w-1.5 before:h-1.5 before:rounded-2xl before:bg-black before:absolute before:-left-2 before:top-1/2 before:-translate-1/2`
                }
              >
                Shop
              </span>
            </button>
            <button
              onClick={handleDiscoverMenu}
              className="w-1/2 p-3 cursor-pointer"
            >
              <span
                className={
                  discoverOpen &&
                  `relative before:w-1.5 before:h-1.5 before:rounded-2xl before:bg-black before:absolute before:-left-2 before:top-1/2 before:-translate-1/2`
                }
              >
                Discover
              </span>
            </button>
          </div>
          <ul className="flex flex-col gap-2 p-5">
            {shopOpen &&
              shopMenuItems.map((item) => (
                <li>
                  <Link href={item.link}>{item.name}</Link>
                </li>
              ))}
            {discoverOpen &&
              discoverMenuItems.map((item) => (
                <li>
                  <Link href={item.link}>{item.name}</Link>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Menu;
