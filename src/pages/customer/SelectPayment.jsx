import React, { useState } from "react";
import { BiWallet, BiCreditCard, BiPlus } from "react-icons/bi";
import { FaApple } from "react-icons/fa";
import { SiGooglepay } from "react-icons/si";

const SelectPayment = ({ totalPrice, onNext, onBack, setPaymentMethod }) => {
    const [selected, setSelected] = useState("wallet");

    const handleSelect = (method) => {
        setSelected(method);
        setPaymentMethod(method);
    };

    return (
        <div className="grid grid-cols-12 gap-10 p-5 text-white">

            {/* LEFT SIDE */}
            <div className="col-span-7">

                {/* Header */}
                <h1 className="text-5xl font-bold">
                    <span className="text-gray-300">Secure </span>
                    <span className="text-orange-500">Payment</span>
                </h1>

                <p className="text-gray-400 mt-3">
                    Choose your preferred fueling method. Your transaction is encrypted and secure.
                </p>

                {/* Wallet */}
                <div
                    onClick={() => handleSelect("wallet")}
                    className={`mt-6 p-5 rounded-2xl border cursor-pointer transition-all
                    ${selected === "wallet" ? "border-orange-500 bg-[#1a2238]" : "border-gray-700 bg-[#0f172a]"}`}
                >
                    <div className="flex justify-between items-center">

                        <div className="flex gap-4 items-center">
                            <div className="bg-orange-500/20 p-3 rounded-lg">
                                <BiWallet className="text-2xl text-orange-400" />
                            </div>

                            <div>
                                <p className="text-lg font-semibold">Fuel Wallet</p>
                                <p className="text-gray-400 text-sm">Kinetic Energy Balance</p>

                                <p className="text-orange-400 text-2xl font-bold mt-2">
                                    $142.50 <span className="text-sm text-gray-400">AVAILABLE</span>
                                </p>
                            </div>
                        </div>

                        <div className={`w-5 h-5 rounded-full border-2 
                            ${selected === "wallet" ? "border-orange-500 bg-orange-500" : "border-gray-500"}`} />
                    </div>
                </div>

                {/* Other Methods */}
                <div className="grid grid-cols-2 gap-4 mt-5">

                    {/* Card */}
                    <div
                        onClick={() => handleSelect("card")}
                        className={`p-4 rounded-xl border cursor-pointer
                        ${selected === "card" ? "border-blue-500 bg-[#1a2238]" : "border-gray-700 bg-[#0f172a]"}`}
                    >
                        <div className="flex justify-between">
                            <BiCreditCard className="text-2xl text-blue-400" />
                            <div className={`w-4 h-4 rounded-full border 
                                ${selected === "card" ? "bg-blue-500 border-blue-500" : "border-gray-500"}`} />
                        </div>

                        <p className="mt-3 font-semibold">Credit/Debit Card</p>
                        <p className="text-sm text-gray-400">Visa, Mastercard, Amex</p>
                    </div>

                    {/* Apple Pay */}
                    <div
                        onClick={() => handleSelect("apple")}
                        className={`p-4 rounded-xl border cursor-pointer
                        ${selected === "apple" ? "border-white bg-[#1a2238]" : "border-gray-700 bg-[#0f172a]"}`}
                    >
                        <div className="flex justify-between">
                            <FaApple className="text-2xl" />
                            <div className={`w-4 h-4 rounded-full border 
                                ${selected === "apple" ? "bg-white border-white" : "border-gray-500"}`} />
                        </div>

                        <p className="mt-3 font-semibold">Apple Pay</p>
                        <p className="text-sm text-gray-400">Express checkout enabled</p>
                    </div>

                    {/* Google Pay */}
                    <div
                        onClick={() => handleSelect("google")}
                        className={`p-4 rounded-xl border cursor-pointer
                        ${selected === "google" ? "border-blue-400 bg-[#1a2238]" : "border-gray-700 bg-[#0f172a]"}`}
                    >
                        <div className="flex justify-between">
                            <SiGooglepay className="text-3xl text-blue-400" />
                            <div className={`w-4 h-4 rounded-full border 
                                ${selected === "google" ? "bg-blue-400 border-blue-400" : "border-gray-500"}`} />
                        </div>

                        <p className="mt-3 font-semibold">Google Pay</p>
                        <p className="text-sm text-gray-400">Safe and fast via Android</p>
                    </div>

                    {/* Add New */}
                    <div className="p-4 rounded-xl border border-dashed border-gray-600 flex items-center justify-center text-gray-400">
                        <BiPlus className="mr-2" /> Add New Method
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                    <button
                        onClick={onBack}
                        className="px-5 py-2 bg-gray-600 rounded"
                    >
                        Back
                    </button>

                    <button
                        onClick={onNext}
                        className="px-5 py-2 bg-orange-500 rounded hover:bg-orange-600"
                    >
                        Pay Now
                    </button>
                </div>
            </div>

            {/* RIGHT SIDE (Order Summary) */}
            <div className="col-span-5">
                <div className="bg-[#0f172a] p-5 rounded-xl border border-gray-700">

                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                    <div className="flex justify-between">
                        <p>Fuel Total</p>
                        <p>₹{(totalPrice - 50 - totalPrice * 0.05).toFixed(2)}</p>
                    </div>

                    <div className="flex justify-between mt-2">
                        <p>GST (5%)</p>
                        <p>₹{(totalPrice * 0.05).toFixed(2)}</p>
                    </div>

                    <div className="flex justify-between mt-2">
                        <p>Delivery</p>
                        <p>₹50</p>
                    </div>

                    <div className="border-t border-gray-700 my-3"></div>

                    <div className="flex justify-between text-lg font-bold">
                        <p>Total</p>
                        <p className="text-orange-400">₹{totalPrice.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SelectPayment;