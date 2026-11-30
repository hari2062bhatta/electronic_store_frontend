
import { FaLongArrowAltRight } from "react-icons/fa";
import apple_logo from "../../assets/apple_logo.png";
import heroimg from "../../assets/heroimg.png";

const HeroSection = () => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-10 bg-gradient-to-r from-slate-100 via-blue-50 to-slate-100 text-gray-900 px-5 py-8 md:px-10 lg:px-16 rounded-xl overflow-hidden">

      {/* Left Content */}
      <div className="flex flex-col gap-4 md:gap-6 w-full md:w-1/2">
        <div className="flex items-center gap-3 bg-oran">
          <img
            src={apple_logo}
            alt="Apple logo"
            className="w-8 h-8 "
          />
          <p className="text-sm md:text-base font-medium">
            Electronics Collection
          </p>
        </div>

        <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">
          Up to 10% <br />
          off Voucher
        </h1>

        <div className="flex items-center gap-2 cursor-pointer text-blue-700 font-semibold hover:text-blue-900 transition-colors">
          <p>Shop Now</p>
          <FaLongArrowAltRight size={20} />
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img
          src={heroimg}
          alt="Electronics collection featuring a smartphone, laptop, earbuds, and smartwatch"
          className="w-full max-w-md lg:max-w-xl h-auto object-contain"
        />
      </div>

    </div>
  );
};

export default HeroSection;
