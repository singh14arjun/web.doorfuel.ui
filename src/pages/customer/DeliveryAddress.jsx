import React, { useState } from "react";
import { BiHome } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { GiPostOffice } from "react-icons/gi";

const DeliveryAddress = ({ onNext, onBack, setAddress }) => {
    const [selectedId, setSelectedId] = useState(null);

    const deliveryAddress = [
        {
            id: 1,
            type: "Current Location",
            address: "2972 Westheimer Rd. Santa Ana, Illinois",
            icon: <CiLocationOn />,
        },
        {
            id: 2,
            type: "Home",
            address: "4517 Washington Ave. Manchester, Kentucky",
            icon: <BiHome />,
        },
        {
            id: 3,
            type: "Office HQ",
            address: "1901 Thornridge Cir. Shiloh, Hawaii",
            icon: <GiPostOffice />,
        },
    ];

    const handleSelect = (item) => {
        setSelectedId(item.id);
        setAddress(item.address);
    };

    const handleContinue = () => {
        if (!selectedId) return alert("Please select address");
        onNext();
    };

    return (
        <div className="p-10 text-white">
            <h2 className="text-3xl font-bold mb-6">Delivery Address 📍</h2>

            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-5">
                    <h3 className="text-4xl font-semibold mb-3">
                        Where is the <span className="text-cyan-400">Fuel</span> needed?
                    </h3>

                    <p className="text-white/50 mb-6">
                        Select a saved location or pinpoint a new spot for our refueling unit.
                    </p>

                    <div className="space-y-4">
                        {deliveryAddress.map((item) => (
                            <div
                                key={item.id}
                                onClick={() => handleSelect(item)}
                                className={`flex items-center justify-between p-4 rounded-xl cursor-pointer border transition-all
                  ${selectedId === item.id
                                        ? "border-orange-400 bg-[#0d1b3d] shadow-lg"
                                        : "border-white/10 bg-[#091328] hover:border-white/30"
                                    }
                `}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className={`text-2xl p-3 rounded-full ${selectedId === item.id
                                            ? "bg-orange-500 text-black"
                                            : "bg-[#13224a]"
                                            }`}
                                    >
                                        {item.icon}
                                    </div>

                                    <div>
                                        <p className="font-semibold text-lg">{item.type}</p>
                                        <p className="text-sm text-white/60">{item.address}</p>
                                    </div>
                                </div>

                                <div
                                    className={`w-5 h-5 rounded-full border-2 ${selectedId === item.id
                                        ? "border-orange-400 bg-orange-400"
                                        : "border-white/40"
                                        }`}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 text-cyan-400 cursor-pointer border-dashed border-2 border-cyan-400 p-2 rounded-lg text-center">
                        + Pin a new location
                    </div>
                </div>

                <div className="col-span-7">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb6tEUUY7EooYwGCg0TAZMqR1aqZ8jOHeQaHSodvHlM7sxd-mlzxtlHnzKXaySmjchmv6JyJvPYo6iJtfRqQU8KiPfq3ChMlikPNft2ewmvGIccvUaO4wo6olRoCZ9Usd4wjiTFahWs63Q6XXnjjDgmfI3nFNJaR-lgQBIWSIg_BfNfIHwWh0v1wV71nB_FSjbg3IZkYcpQVeMwVI1Nfnp8efK6QLQ5daWTnMEMtk48pS2XSUooY8QxANf6OloI66owhF5bjUIw8E"
                        alt="map"
                        className="rounded-xl w-full h-120 object-cover"
                    />
                </div>
            </div>

            <div className="flex justify-between mt-8">
                <button
                    onClick={onBack}
                    className="bg-gray-500 px-6 py-2 rounded hover:bg-gray-600"
                >
                    Back
                </button>

                <button
                    onClick={handleContinue}
                    className="bg-blue-500 px-6 py-2 rounded hover:bg-blue-600"
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

export default DeliveryAddress;