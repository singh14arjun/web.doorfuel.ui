import { BiBook } from "react-icons/bi"
import { BsFuelPump } from "react-icons/bs"
import { CiSettings, CiWallet } from "react-icons/ci"
import { FaHistory } from "react-icons/fa"
import { IoMdTime, IoMdTimer } from "react-icons/io"
import { TiMediaEject } from "react-icons/ti"
import { Link, Outlet } from "react-router-dom"
import { useTheme } from "../../context/ThemeContext"
import { IoCall } from "react-icons/io5"

const UserLayout = () => {
    const { isDark } = useTheme()
    return (
        <div className="h-screen">
            <div className="grid grid-cols-1 md:grid-cols-12">

                <div className="col-span-2 ">
                    <aside className="border-r border-blue-500/40 h-screen px-2 sticky top-0 animate-in" style={{ backgroundColor: isDark ? "#101a2c" : "var(--color-bg-secondary)", color: isDark ? "var(--color-text)" : "var(--color-text-light)" }}>
                        <div className="flex flex-col gap-25 justify-between p-2">
                            <div className="flex flex-col gap-2 justify-center">

                                <div className="flex items-center gap-2 py-8">
                                    <BsFuelPump className="bg-blue-500 text-5xl p-2 rounded" />
                                    <p className={`text-4xl font-semibold ${isDark ? "text-white" : "text-gray-700"}`} >Door <span className="text-blue-500">Fuel</span></p>
                                </div>
                                <div className="flex flex-col gap-5">
                                    <div className="bg-blue-500/10 p-2 rounded-lg">
                                        <Link to="/user/dashboard" className="flex items-center gap-2 text-blue-500 text-md font-semibold"><BsFuelPump size={20} /> Dashboard</Link>
                                    </div>
                                    <div className="bg-blue-500/10 p-2 rounded-lg">
                                        <Link to="/user/dashboard/stations" className="flex items-center gap-2 text-blue-500 text-md font-semibold"><BsFuelPump size={20} /> Stations</Link>
                                    </div>
                                    <div className="bg-blue-500/10 p-2 rounded-lg">
                                        <Link to="/user/dashboard/bookings" className="flex items-center gap-2 text-blue-500 text-md font-semibold"><IoMdTime size={20} /> Bookings</Link>
                                    </div>
                                    <div className="bg-blue-500/10 p-2 rounded-lg">
                                        <Link to="/user/dashboard/orders" className="flex items-center gap-2 text-blue-500 text-md font-semibold"><FaHistory size={20} /> Orders</Link>
                                    </div>
                                    <div className="bg-blue-500/10 p-2 rounded-lg">
                                        <Link to="/user/dashboard/wallet" className="flex items-center gap-2 text-blue-500 text-md font-semibold"><CiWallet size={20} /> Wallet</Link>
                                    </div>
                                    <div className="bg-blue-500/10 p-2 rounded-lg">
                                        <Link to="/user/dashboard/settings" className="flex items-center gap-2 text-blue-500 text-md font-semibold"> <CiSettings size={20} />Settings</Link>
                                    </div>
                                </div>

                            </div>
                            <div className="flex flex-col gap-2 justify-center ">
                                <p className="text-gray-500">Do you have any questions?</p>
                                <p className="text-gray-500">Contact our support team</p>
                                <button className="bg-blue-500 text-black p-2 rounded transition-all font-semibold cursor-pointer flex items-center gap-2 "><IoCall /> Contact Support</button>
                            </div>
                        </div>
                    </aside>
                </div>
                <div className="col-span-10">
                    <main>
                        <Outlet />
                    </main>
                </div>
            </div>
        </div>
    )
}

export default UserLayout