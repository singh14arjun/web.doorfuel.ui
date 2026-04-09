import React from 'react'
import { Outlet, useParams } from 'react-router-dom'
import { fuelPrices, fuelStations } from '../../data/fuelStation';
import { FaLocationArrow, FaPlus } from "react-icons/fa6";
import { useTheme } from "../../context/ThemeContext";
import { BsPlus } from 'react-icons/bs';
import { TextField } from '@mui/material';
import { FaMinus } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import DeliveryAddress from './DeliveryAddress';
import SelectPayment from './SelectPayment';

const BookingPage = () => {
    const { isDark } = useTheme();
    const { id } = useParams();
    const navigate = useNavigate();
    const [step, setStep] = React.useState(1);
    const [address, setAddress] = React.useState("");
    const [paymentMethod, setPaymentMethod] = React.useState("");
    const textColor = isDark ? "white" : "black";

    const fuelStation = fuelStations.find(
        (fuelStation) => fuelStation.id === id
    );

    const stationFuelPrices = fuelPrices.filter(
        (fuel) => fuel.fuelStationId === id
    );

    const [selectedFuel, setSelectedFuel] = React.useState(null);


    const [fuelQuantities, setFuelQuantities] = React.useState({});
    const [fuelPricesInput, setFuelPricesInput] = React.useState({});

    React.useEffect(() => {
        if (stationFuelPrices.length > 0) {
            setSelectedFuel(stationFuelPrices[0].fuelType);
        }
    }, [id]);

    const totalPrice = stationFuelPrices.reduce((acc, fuel) => {
        const qty = fuelQuantities[fuel.fuelType] || 0;
        return acc + qty * fuel.pricePerLitre;
    }, 0);

    const gst = totalPrice / 100 * 5;
    const deliveryCharge = 50;
    const totalAmount = totalPrice + gst + deliveryCharge;

    const handleQuantityChange = (fuelType, qty, pricePerLitre) => {
        const quantity = Number(qty) || 0;

        setFuelQuantities((prev) => ({
            ...prev,
            [fuelType]: quantity
        }));

        setFuelPricesInput((prev) => ({
            ...prev,
            [fuelType]: quantity * pricePerLitre
        }));
    };

    // ✅ Price → Quantity
    const handlePriceChange = (fuelType, price, pricePerLitre) => {
        const amount = Number(price) || 0;

        setFuelPricesInput((prev) => ({
            ...prev,
            [fuelType]: amount
        }));

        setFuelQuantities((prev) => ({
            ...prev,
            [fuelType]: amount / pricePerLitre
        }));
    };

    // ✅ Buttons Sync
    const handleIncrease = (fuelType, pricePerLitre) => {
        const newQty = (fuelQuantities[fuelType] || 0) + 1;
        handleQuantityChange(fuelType, newQty, pricePerLitre);
    };

    const handleDecrease = (fuelType, pricePerLitre) => {
        const newQty = Math.max(0, (fuelQuantities[fuelType] || 0) - 1);
        handleQuantityChange(fuelType, newQty, pricePerLitre);
    };

    const handleProceedToPayment = () => {
        setStep(2);
    };

    const handlePayment = () => {
        setStep(3);
    };
    const handleNext = () => setStep((prev) => prev + 1);
    const handleBack = () => setStep((prev) => prev - 1);

    const bgColor = (fuelType) => {
        if (fuelType === "Petrol") return "bg-amber-500/20";
        if (fuelType === "Diesel") return "bg-blue-500/20";
        if (fuelType === "CNG") return "bg-green-500/20";
        if (fuelType === "LPG") return "bg-purple-500/20";
        return "bg-gray-500/20";
    };

    const borderColor = (fuelType) => {
        if (fuelType === "Petrol") return "border-amber-500";
        if (fuelType === "Diesel") return "border-blue-500";
        if (fuelType === "CNG") return "border-green-500";
        if (fuelType === "LPG") return "border-purple-500";
        return "border-gray-500";
    };

    return (
        <>
            <div className='flex justify-between px-10 pt-5'>
                {["Fuel", "Address", "Payment"].map((label, index) => (
                    <div key={index} className='flex-1 text-center'>
                        <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center 
                ${step >= index + 1 ? "bg-blue-500 text-white" : "bg-gray-300"}`}>
                            {index + 1}
                        </div>
                        <p className='text-sm mt-1'>{label}</p>
                    </div>
                ))}
            </div>
            {
                step === 1 && (



                    <div className='grid grid-cols-12 gap-10 p-5 py-10'
                        style={{
                            background: isDark ? "var(--bg-primary)" : "var(--bg-secondary)",

                        }}
                    >
                        <div className='col-span-7 p-5'>
                            <p className='text-6xl font-semibold text-blue-500'>Energize Your Journey</p>
                            <p className='text-gray-500 py-5'>
                                Select your fuel type and quantity.
                            </p>

                            <div className='mt-4'>
                                <p className='font-semibold mb-2'>Fuel Type</p>

                                <div className='flex gap-2'>
                                    {stationFuelPrices.map((fuel) => {
                                        const qty = fuelQuantities[fuel.fuelType] || 0;
                                        const priceVal = fuelPricesInput[fuel.fuelType] || 0;

                                        return (
                                            <div
                                                key={fuel.id}
                                                className={`flex flex-col gap-4 justify-between border rounded p-3 
                                        ${fuel.fuelType === selectedFuel ? "border-blue-500" : ""}
                                        ${bgColor(fuel.fuelType)} ${borderColor(fuel.fuelType)}`}
                                            >

                                                <div className='flex justify-between mb-2'>
                                                    <span>{fuel.fuelType}</span>
                                                    <span>₹{fuel.pricePerLitre}</span>
                                                </div>
                                                <input
                                                    type='range'
                                                    min={0}
                                                    max={100}
                                                    value={qty}
                                                    onChange={(e) =>
                                                        handleQuantityChange(
                                                            fuel.fuelType,
                                                            e.target.value,
                                                            fuel.pricePerLitre
                                                        )
                                                    }
                                                />

                                                <TextField
                                                    type='number'
                                                    label="Litres"
                                                    value={qty}
                                                    onChange={(e) =>
                                                        handleQuantityChange(
                                                            fuel.fuelType,
                                                            e.target.value,
                                                            fuel.pricePerLitre
                                                        )
                                                    }
                                                    fullWidth
                                                    className='mt-2'
                                                />

                                                <TextField
                                                    type='number'
                                                    label="Amount ₹"
                                                    value={priceVal}
                                                    onChange={(e) =>
                                                        handlePriceChange(
                                                            fuel.fuelType,
                                                            e.target.value,
                                                            fuel.pricePerLitre
                                                        )
                                                    }
                                                    fullWidth
                                                    className='mt-2'
                                                />

                                                <div className='flex items-center gap-4 mt-2'>

                                                    <FaMinus className='bg-red-500 text-white p-1 rounded-full text-2xl cursor-pointer' onClick={() => handleDecrease(fuel.fuelType, fuel.pricePerLitre)} />


                                                    <span className='text-lg'>{qty.toFixed(2)}</span>


                                                    <FaPlus className='bg-green-600 text-white p-1 rounded-full text-2xl cursor-pointer' onClick={() => handleIncrease(fuel.fuelType, fuel.pricePerLitre)} />

                                                </div>

                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className='p-5 col-span-5'>
                            <div className='px-10'>

                                <div className='bg-[#091328] rounded border-t border-blue-500/40 overflow-hidden'>
                                    <div className='relative w-full h-50'>
                                        <img
                                            className='h-full w-full object-cover'
                                            src='https://lh3.googleusercontent.com/aida-public/AB6AXuAPdAV0vtrPZxy1d8mFMnzgPgVMwrgGTYeJDQcPYUuyKrXOOuiUXc_t5M1OY0I6PSc69lLW8lxSPSzw9b9K6Bic5fYP7Zbev1yPp0i__uhPjRDqrswxwYzehU64cb5F3Eio5Lq5QEoOfq0Ab4fMrUV9phhaZ76QTl8OPI0sKQHAqH_1ug2lrkOSPk1I9lKidbxrlEJjZGVqFycuXtkfmv9T9CP5SSHgKW0VIw6oqHB-sERXlRW7tEN3J-qBzN3sLawwzsR9UwVQaOw'
                                            alt='fuel'
                                        />
                                    </div>

                                    <div className='flex gap-2 p-3'>
                                        <FaLocationArrow className='text-5xl text-white bg-blue-600 p-2 rounded-full' />
                                        <div>
                                            <p className='font-semibold text-red-500'>Dispatching from</p>
                                            <p className='text-sm'>{fuelStation?.name}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* BILL */}
                                <div className='bg-[#091328] flex flex-col gap-4 p-3 mt-3'>
                                    {stationFuelPrices.map((fuel) => {
                                        const qty = fuelQuantities[fuel.fuelType] || 0;
                                        if (qty === 0) return null;

                                        const total = qty * fuel.pricePerLitre;

                                        return (
                                            <div key={fuel.id} className='flex justify-between'>
                                                <p>{fuel.fuelType}</p>
                                                <p>₹{total.toFixed(2)}</p>
                                            </div>
                                        );
                                    })}

                                    <div className='flex justify-between'>
                                        <p>GST %5</p>
                                        <p>{gst.toFixed(2)}</p>
                                    </div>
                                    <div className='flex justify-between'>
                                        <p>Delivery Charges</p>
                                        <p>₹50</p>
                                    </div>
                                    <div className='border-t'></div>

                                    <div className='flex justify-between font-bold text-lg' >
                                        <p className='text-red-400'>Total</p>
                                        <div className='flex flex-col gap-2'>
                                            <p className='text-red-500'>₹{totalPrice.toFixed(2)}</p>
                                            <p className='text-red-400'>₹{totalAmount.toFixed(2)}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <button className='w-full bg-blue-500 text-white py-2 rounded cursor-pointer hover:bg-blue-600 transition-colors' onClick={() => handleProceedToPayment()}>Proceed to Payment</button>
                                        <p className='text-center text-sm text-gray-500 py-2'>
                                            By confirming, you agree to our terms of delivery and safety protocols for onsite fueling.</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                )}

            {
                step === 2 && (
                    <div className='col-span-5'>
                        <DeliveryAddress onNext={handleNext} onBack={handleBack} setAddress={setAddress} />

                    </div>
                )
            }

            {
                step === 3 && (
                    <div className='col-span-5'>
                        <SelectPayment onNext={handleNext} onBack={handleBack} totalPrice={totalAmount} />

                    </div>
                )
            }
        </>
    )
}

export default BookingPage;