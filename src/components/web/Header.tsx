import { ModeToggle } from "@/components/web/ModeToggle";
import NavCrumb from "./NavCrumb";

const Header = () => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-5">
        <img
          src="/logo2.png"
          alt=""
          className="w-20 h-20 rounded-lg object-cover"
        />
        <div className="flex flex-col">
          <h1 className="text-md">Kaung San</h1>
          <h2 className="text-2xl font-semibold mt-1">
            A Full Stack Developer
          </h2>
          <NavCrumb />
        </div>
      </div>
      <ModeToggle />
    </div>
  );
};

export default Header;
