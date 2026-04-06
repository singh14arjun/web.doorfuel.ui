import { BsFuelPump } from "react-icons/bs";
import { CiSettings, CiWallet } from "react-icons/ci";
import { FaHistory } from "react-icons/fa";
import { IoMdTime } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { GoSidebarCollapse, GoSidebarExpand } from "react-icons/go";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useState } from "react";

const UserLayout = () => {
    const { isDark } = useTheme();
    const [isAsideOpen, setIsAsideOpen] = useState(false);

    const menu = [
        { name: "Dashboard", path: "/user/dashboard", icon: <BsFuelPump /> },
        { name: "Stations", path: "/user/dashboard/stations", icon: <BsFuelPump /> },
        { name: "Bookings", path: "/user/dashboard/bookings", icon: <IoMdTime /> },
        { name: "Orders", path: "/user/dashboard/orders", icon: <FaHistory /> },
        { name: "Wallet", path: "/user/dashboard/wallet", icon: <CiWallet /> },
        { name: "Settings", path: "/user/dashboard/settings", icon: <CiSettings /> },
    ];

    return (
        <div className="h-screen flex overflow-hidden">

            <div className="relative">

                {isAsideOpen && (
                    <div
                        className="fixed inset-0 bg-black/40 z-40 md:hidden"
                        onClick={() => setIsAsideOpen(false)}
                    />
                )}

                <aside
                    className={`
          h-screen px-2 z-50 transition-transform duration-300
          border-r border-blue-500/40

          fixed md:relative
          w-64

          ${isAsideOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
                    style={{
                        background: isDark ? "var(--bg-primary)" : "var(--bg-secondary)",
                        color: isDark ? "var(--color-text)" : "var(--color-text-light)",
                    }}
                >
                    <div className="flex flex-col justify-between p-2 h-full">

                        <div>
                            <div className="flex items-center gap-2 py-8">
                                <BsFuelPump className="bg-blue-500 text-5xl p-2 rounded" />
                                <p className={`text-2xl font-semibold ${isDark ? "text-white" : "text-gray-700"}`}>
                                    Door <span className="text-blue-500">Fuel</span>
                                </p>
                            </div>

                            <div className="flex flex-col gap-4">
                                {menu.map((item, i) => (
                                    <Link
                                        key={i}
                                        to={item.path}
                                        onClick={() => setIsAsideOpen(false)}
                                        className="bg-blue-500/10 p-2 rounded-lg flex items-center gap-2 text-blue-500 font-semibold"
                                    >
                                        {item.icon} {item.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-gray-500 text-sm">Need help?</p>
                            <button className="mt-2 bg-blue-500 text-black p-2 rounded flex items-center gap-2 w-full">
                                <IoCall /> Contact
                            </button>
                        </div>
                    </div>
                </aside>

                <button
                    onClick={() => setIsAsideOpen(!isAsideOpen)}
                    className="md:hidden fixed top-4 left-4 z-[60] bg-blue-500 text-white p-2 rounded-full shadow-lg"
                >
                    {isAsideOpen ? <GoSidebarCollapse /> : <GoSidebarExpand />}
                </button>
            </div>

            <div className="flex-1 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default UserLayout;