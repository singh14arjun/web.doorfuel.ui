import {
  BsFillFuelPumpFill,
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
        background: isDark
          ? "var(--bg-primary)"
          : "var(--bg-primary)",

      }}
      className="border-t border-[var(--border-color)] py-16"
      id="footer"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid sm:grid-cols-4 mb-10 gap-8">

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <BsFillFuelPumpFill className="bg-cyan-500 p-1 text-3xl rounded text-black" />
              <p className="font-bold text-lg">
                Door<span className="text-cyan-500">Fuel</span>
              </p>
            </div>

            <p className="text-[var(--text-secondary)]">
              Premium on-demand fueling <br />
              logistics for the modern era.
            </p>

            <div className="flex gap-6 text-xl">
              <Link className="hover:text-cyan-400"><FaGlobeAsia /></Link>
              <Link className="hover:text-cyan-400"><MdOutlineAlternateEmail /></Link>
              <Link className="hover:text-cyan-400"><MdOutlineMessage /></Link>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-bold mb-3" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>
              Company
            </h1>
            <div className="flex flex-col gap-2">
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>About Us</Link>
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Career</Link>
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Safety Protocol</Link>
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Sustainability</Link>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-bold mb-3" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>
              Service
            </h1>
            <div className="flex flex-col gap-2">
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Private Delivery</Link>
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Enterprise Fleet</Link>
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Partner Network</Link>
              <Link className="hover:text-cyan-400" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>Emergency Support</Link>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-bold mb-3" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>
              Contact
            </h1>

            <div className="flex flex-col gap-3" style={{ color: isDark ? "var(--text-secondary)" : "var(--text-primary)" }}>
              <div className="flex items-center gap-2">
                <CiMail className="bg-cyan-500 p-1 text-xl rounded text-black" />
                <p>hello@doorfuel.com</p>
              </div>

              <div className="flex items-center gap-2">
                <IoCall className="bg-cyan-500 p-1 text-xl rounded text-black" />
                <p>1234122344</p>
              </div>

              <div className="flex items-center gap-2">
                <IoLocationSharp className="bg-cyan-500 p-1 text-xl rounded text-black" />
                <p>Mohali Chandigarh</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--border-color)] flex justify-between py-4 text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} DoorFuel Inc.</p>

          <div className="flex gap-4">
            <p className="hover:text-cyan-400 cursor-pointer">Privacy</p>
            <p className="hover:text-cyan-400 cursor-pointer">Terms</p>
            <p className="hover:text-cyan-400 cursor-pointer">Support</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;