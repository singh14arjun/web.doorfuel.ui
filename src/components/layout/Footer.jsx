import {
  BsCheckAll,
  BsFillFuelPumpFill,
  BsMailbox,
  BsPin,
} from "react-icons/bs";
import { CiMail } from "react-icons/ci";
import { FaGlobeAsia } from "react-icons/fa";
import { IoCall, IoLocationSharp } from "react-icons/io5";
import { MdOutlineAlternateEmail, MdOutlineMessage } from "react-icons/md";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const Footer = () => {
  const { isDark } = useTheme();
  return (
    <footer
      style={{
        backgroundColor: isDark ? "var(--color-bg-secondary)" : "var(--color-bg-white)",
        color: isDark ? "var(--color-white)" : "var(--color-black)",
      }}
      className="border-t border-white/5 py-16 text-slate-500"
      id="footer"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid sm:grid-cols-4 mb-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="">
                <BsFillFuelPumpFill className="bg-cyan-500 px-1 text-4xl rounded text-black" />
              </span>
              <p className="font-bold text-lg">
                Door<span className="text-cyan-500">Fuel</span>
              </p>
            </div>
            <p>
              Premium on-demand fueling <br />
              logistics for the modern era.
            </p>
            <div className="flex flex-row gap-10">
              <Link>
                <FaGlobeAsia />
              </Link>
              <Link>
                <MdOutlineAlternateEmail />
              </Link>
              <Link>
                <MdOutlineMessage />
              </Link>
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold uppercase">Company</h1>
            <div className="flex flex-col gap-2">
              <Link>About Us</Link>
              <Link>Career </Link>
              <Link>Saftey Protocol</Link>
              <Link>Sustainability</Link>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold uppercase">Service</h1>
            <Link>Private Delivery</Link>
            <Link>Enterprise Fleet</Link>
            <Link>Partner Network</Link>
            <Link>Emergency Support</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold uppercase">Contact</h1>
            <div className="flex gap-2 items-center">
              <CiMail className="bg-cyan-500 px-1 text-2xl rounded text-black" />
              <p>hello@doorfuel.com</p>
            </div>
            <div className="flex gap-2 items-center">
              <IoCall className="bg-cyan-500 px-1 text-2xl rounded text-black" />
              <p>1234122344</p>
            </div>
            <div className="flex gap-2 items-center">
              <IoLocationSharp className="bg-cyan-500 px-1 text-2xl rounded text-black" />
              <p>Mohali Chandigarh</p>
            </div>
          </div>
        </div>
        <div className="border-t-2 flex justify-between py-4">
          <p>© {new Date().getFullYear()} DoorFuel Inc. Night Delivery Ops.</p>
          <div className="flex gap-4">
            <p>Privacy</p>
            <p>Privacy</p>
            <p>Privacy</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
