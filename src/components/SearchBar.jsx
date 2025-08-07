import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <form className="flex items-center justify-center relative">
      <Search
        size={16}
        className="absolute left-5 bottom-1/2 translate-y-[50%]"
      />
      <input
        type="search"
        placeholder="Search"
        className="w-[calc(100%-40px)] pl-6 pb-1 border-b-1 border-black focus:outline-0"
      />
    </form>
  );
};

export default SearchBar;
