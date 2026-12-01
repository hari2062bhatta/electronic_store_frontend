import {  useState } from "react";

const Top = () => {
  const [language, setLanguage] = useState("English");
   
  return (
    <div className="bg-black px-4 py-3 text-sm text-white sm:px-6">

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-around gap-2 sm:flex-row">

        {/* Promotional Text */}
        <p className="text-center ml-40  sm:text-left sm:text-sm">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          <span className="ml-2 cursor-pointer font-semibold underline underline-offset-4 hover:text-gray-300">
            Shop Now
          </span>
        </p>

        {/* Language Selector */}
        <div className="flex shrink-0 items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="cursor-pointer bg-black text-sm text-white outline-none"
          >
            <option value="English">English</option>
            <option value="Nepali">Nepali</option>
          </select>
        </div>

      </div>
    </div>
  );
};

export default Top;