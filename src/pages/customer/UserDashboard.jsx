import React, { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { Button, FormControl, Input, InputLabel, MenuItem, Select } from "@mui/material";
import { BiCart, BiCurrentLocation, BiGasPump, BiLocationPlus, BiPin, BiStar, BiSun, BiTime, BiWallet } from "react-icons/bi";
import { fuelStations } from "../../data/fuelStation";
import { fuelPrices } from "../../data/fuelStation";
import { CiDark, CiLight } from "react-icons/ci";
import { IconButton } from "@mui/material";
import { motion } from "framer-motion";
import { FiFilter } from "react-icons/fi";
import { addresses } from "../../data/address";
import AliceCarousel, { Link } from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { BsFuelPump } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
    const { isDark, toggleTheme } = useTheme();

    console.log(fuelStations);
    const handleToggle = () => {
        toggleTheme();
        document.documentElement.classList.toggle("dark");
    };






    const [vehicle, setVehicle] = useState("");


    const [filters, setFilters] = useState({
        fuelType: "",
        sortBy: "",
        openNow: false,
    });
    ;

    const navigate = useNavigate();

    const filteredStations = fuelStations
        .filter((station) => {

            const searchText = vehicle.toLowerCase();

            const address = addresses.find(
                (addr) => addr.id === station.addressId
            );

            const matchesSearch =
                station.name.toLowerCase().includes(searchText) ||
                station.brand.toLowerCase().includes(searchText) ||
                address?.city?.toLowerCase().includes(searchText);

            const matchesFuel =
                !filters.fuelType ||
                station.fuelTypes.includes(filters.fuelType);

            const matchesOpen =
                !filters.openNow || station.isActive;

            return matchesSearch && matchesFuel && matchesOpen;
        })
        .sort((a, b) => {
            if (filters.sortBy === "rating") {
                return b.rating - a.rating;
            }

            if (filters.sortBy === "nearest") {
                return a.id - b.id;
            }

            return 0;
        });

    const handleBookFuel = (stationId) => {
        console.log(stationId);
        navigate(`/user/dashboard/booking/${stationId}`);
    };
    return (
        <div
            className=" min-h-screen flex flex-col gap-5 animate-fade-in delay-1000 "
            style={{
                background: isDark
                    ? "var(--bg-primary)"
                    : "var(--bg-primary)",
                color: isDark ? "var(--color-text)" : "var(--color-text-dark)",
            }}
        >
            <div className={`flex justify-between items-center ${isDark ? "bg-[#101a2c]" : "bg-gray-100"} py-5 px-5 border-b border-blue-600 sticky top-0 z-10 animate-fade-in delay-500`}>
                <div className="flex gap-2 w-full md:w-1/2">
                    <input
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="Enter your vehicle number"
                        className="flex-1 p-2 rounded border outline-none text-black"
                    />
                    <Button variant="contained" color="primary">
                        Check
                    </Button>
                </div>
                <div className="flex gap-5 items-center">

                    <div className="flex items-center bg-blue-500 p-2 rounded-full w-10 h-10"><BiCart size={30} /></div>
                    <div className="flex items-center bg-green-500 p-2 rounded-full w-10 h-10"><BiWallet size={30} /></div>
                    <IconButton color="inherit" onClick={handleToggle}>
                        <motion.div
                            key={isDark}
                            initial={{ rotate: 0, opacity: 0 }}
                            animate={{ rotate: 180, opacity: 1 }}
                            transition={{ duration: 0.4 }}
                        >
                            {isDark ? (
                                <CiLight
                                    style={{
                                        fontSize: "36px",
                                        background: "#facc15",
                                        borderRadius: "50%",
                                        padding: "4px",
                                        color: "black"
                                    }}
                                />
                            ) : (
                                <CiDark style={{ fontSize: "36px", color: "white", background: "#155dfa", borderRadius: "50%", padding: "4px" }} />
                            )}
                        </motion.div>
                    </IconButton>

                </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-5">

                <div className="flex flex-col gap-2">
                    <h2 className="text-4xl font-semibold">Fuel Stations</h2>
                    <p className="text-gray-500">Find the nearest fuel stations</p>
                </div>

                <div className="md:flex hidden justify-center items-center">

                    <Button variant="contained" color="primary" sx={{ height: "40px", gap: 1, fontSize: "14px", fontWeight: "bold", display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <BiCurrentLocation size={25} /> Set Current Location
                    </Button>
                </div>


            </div>

            <div className="flex flex-col md:flex-row justify-between gap-4 mb-6 px-5">


                <div className="flex flex-wrap justify-start items-center gap-3">

                    <button
                        onClick={() => setFilters(prev => ({ ...prev, sortBy: "nearest" }))}
                        className={`flex items-center gap-1 px-3 py-2 rounded  transition
                                ${filters.sortBy === "nearest"
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-blue-600 text-white border-gray-300 hover:bg-gray-100 hover:text-black"
                            }`}
                    >
                        <BiPin /> Nearest
                    </button>

                    <button
                        onClick={() => setFilters(prev => ({ ...prev, sortBy: "rating" }))}
                        className={`flex items-center gap-1 px-3 py-2 rounded  transition
                                    ${filters.sortBy === "rating"
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-blue-600 text-white border-gray-300 hover:bg-gray-100 hover:text-black"
                            }`}
                    >
                        <BiStar /> Top Rated
                    </button>

                    <button
                        onClick={() =>
                            setFilters(prev => ({ ...prev, openNow: !prev.openNow }))
                        }
                        className={`flex items-center gap-1 px-3 py-2 rounded  transition
                                    ${filters.openNow
                                ? "bg-green-600 text-white border-green-600"
                                : "bg-blue-600 text-white border-gray-300 hover:bg-gray-100 hover:text-black"
                            }`}
                    >
                        <BiTime /> Open Now
                    </button>

                    {(filters.fuelType || filters.sortBy || filters.openNow) && (
                        <button
                            onClick={() =>
                                setFilters({
                                    fuelType: "",
                                    sortBy: "",
                                    openNow: false
                                })
                            }
                            className="px-3 py-2 rounded border border-red-400 text-red-500 hover:bg-red-50"
                        >
                            Reset
                        </button>
                    )}

                </div>
                <div
                    className={`w-fit flex items-center gap-2 rounded ${isDark
                        ? "bg-gray-800 text-white"
                        : "bg-white text-black "
                        }`}>

                    <FiFilter size={20} />

                    <select
                        className="bg-transparent text-white"
                        id="fuelType"
                        value={filters.fuelType}
                        onChange={(e) =>
                            setFilters(prev => ({ ...prev, fuelType: e.target.value }))
                        }>
                        <option value="" className="text-black">Select Fuel</option>
                        <option value="Petrol" className="text-black">Petrol</option>
                        <option value="Premium Petrol" className="text-black">Premium Petrol</option>
                        <option value="Diesel" className="text-black">Diesel</option>
                        <option value="CNG" className="text-black">CNG</option>
                        <option value="LPG" className="text-black">LPG</option>
                    </select>
                </div>
            </div>



            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 px-5">
                {filteredStations.map((station) => {
                    const address = addresses.find(
                        (addr) => addr.id === station.addressId
                    );

                    const image = station?.images[0];

                    return (
                        <div
                            key={station.id}
                            className={`rounded-lg px-3 py-3 shadow ${isDark ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
                                } relative`}
                        >

                            <AliceCarousel
                                mouseTracking
                                infinite
                                autoPlay
                                autoPlayInterval={2000}
                                disableDotsControls
                                disableButtonsControls
                                items={station.images.map((img, i) => (
                                    <img
                                        key={i}
                                        src={img}
                                        alt={station.name}
                                        className="w-full h-40 object-cover rounded relative"
                                    />
                                ))}
                            />

                            <h2 className="text-lg font-semibold mt-2">{station.name}</h2>
                            <p className="text-sm">{station.brand}</p>

                            <div className="text-sm mt-1">
                                <p>
                                    {address?.street}, {address?.city}
                                </p>
                            </div>

                            <div className="flex justify-between text-sm mt-2">
                                <span>{station.openingHours}</span>
                            </div>
                            <div className="">
                                <span className="absolute top-0 right-0 bg-amber-500/90 text-white px-2 py-1 rounded">⭐ {station.rating}</span>
                            </div>
                            <div className="flex justify-between mt-2 text-sm">
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {station.fuelTypes.map((fuelType, i) => (
                                        <span
                                            key={i}
                                            className="bg-cyan-500 text-white text-xs px-2 py-1 rounded"
                                        >
                                            {fuelType}
                                        </span>
                                    ))}
                                </div>

                                <span
                                    className={
                                        station.isActive ? "text-green-500" : "text-red-500"
                                    }
                                >
                                    {station.isActive ? "Open" : "Closed"}
                                </span>
                            </div>

                            <div className="flex justify-center w-full">
                                {station?.isActive ? (
                                    <button
                                        onClick={() => handleBookFuel(station?.id)}
                                        className="mt-3 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition text-center block"
                                    >
                                        Book Fuel
                                    </button>
                                ) : (
                                    <button
                                        disabled
                                        className="mt-3 w-full bg-red-500/50 text-white py-2 rounded cursor-not-allowed"
                                    >
                                        Not Available
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div >
    );
};

export default UserDashboard;