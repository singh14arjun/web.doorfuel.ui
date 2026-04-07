import React from 'react'
import { useParams } from 'react-router-dom'
import { fuelPrices, fuelStations } from '../../data/fuelStation';
import { FaLocationArrow } from "react-icons/fa6";
import { useTheme } from "../../context/ThemeContext";
import { BsFileMinus, BsPlus } from 'react-icons/bs';

const BookingPage = () => {
    const { isDark } = useTheme();
    const { id } = useParams();

    const fuelStation = fuelStations.find(
        (fuelStation) => fuelStation.id === id
    );

    const stationFuelPrices = fuelPrices.filter(
        (fuel) => fuel.fuelStationId === id
    );

    const [selectedFuel, setSelectedFuel] = React.useState(null);
    const [quantity, setQuantity] = React.useState(1);
    const [fuelQuantities, setFuelQuantities] = React.useState({});
    React.useEffect(() => {
        if (stationFuelPrices.length > 0) {
            setSelectedFuel(stationFuelPrices[0].fuelType);
        }
    }, [id]);


    const selectedFuelData = stationFuelPrices.find(
        (fuel) => fuel.fuelType === selectedFuel
    );

    const totalPrice = stationFuelPrices.reduce((acc, fuel) => {
        const qty = fuelQuantities[fuel.fuelType] || 0;
        return acc + qty * fuel.pricePerLitre;
    }, 0);

    const handleIncrease = (fuelType) => {
        setFuelQuantities((prev) => ({
            ...prev,
            [fuelType]: (prev[fuelType] || 0) + 1
        }));
    };

    const handleDecrease = (fuelType) => {
        setFuelQuantities((prev) => ({
            ...prev,
            [fuelType]: Math.max(0, (prev[fuelType] || 0) - 1)
        }));
    };
    return (
        <>
            <div className='grid grid-cols-12 gap-10 '>

                <div className='col-span-7'>
                    <p>Energize Your Journey</p>
                    <p>Select your fuel type and quantity.</p>

                    <div className='mt-4'>
                        <p className='font-semibold mb-2'>Fuel Type</p>
                        <div className='flex gap-2'>
                            {stationFuelPrices.map((fuel) => {
                                const qty = fuelQuantities[fuel.fuelType] || 0;

                                return (
                                    <div key={fuel.id} className='flex flex-col justify-between border p-3 rounded mb-3'>

                                        <div className='flex justify-between mb-2'>
                                            <span>{fuel.fuelType}</span>
                                            <span>₹{fuel.pricePerLitre}</span>
                                        </div>

                                        <div className='flex items-center gap-4'>
                                            <button
                                                onClick={() => handleDecrease(fuel.fuelType)}
                                                className='bg-gray-700 px-3 py-1 rounded text-white'
                                            >
                                                <BsFileMinus />
                                            </button>

                                            <span className='text-lg'>{qty}</span>

                                            <button
                                                onClick={() => handleIncrease(fuel.fuelType)}
                                                className='bg-blue-600 px-3 py-1 rounded text-white'
                                            >
                                                <BsPlus />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>



                </div>

                <div className='p-5 col-span-5'>
                    <div className='px-10'>
                        <div className='bg-[#091328] rounded border-t border-blue-500/40 overflow-hidden'>

                            <div className='relative w-full h-50'>
                                <img
                                    className='h-full w-full object-cover'
                                    src='https://lh3.googleusercontent.com/aida-public/AB6AXuAPdAV0vtrPZxy1d8mFMnzgPgVMwrgGTYeJDQcPYUuyKrXOOuiUXc_t5M1OY0I6PSc69lLW8lxSPSzw9b9K6Bic5fYP7Zbev1yPp0i__uhPjRDqrswxwYzehU64cb5F3Eio5Lq5QEoOfq0Ab4fMrUV9phhaZ76QTl8OPI0sKQHAqH_1ug2lrkOSPk1I9lKidbxrlEJjZGVqFycuXtkfmv9T9CP5SSHgKW0VIw6oqHB-sERXlRW7tEN3J-qBzN3sLawwzsR9UwVQaOw'
                                    alt='fuel'
                                />
                                <div className='absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/50 to-transparent'></div>
                            </div>

                            <div className='flex gap-2 p-3'>
                                <FaLocationArrow className='text-5xl text-white bg-blue-600 p-2 rounded-full' />
                                <div>
                                    <p className='font-semibold text-red-500'>Dispatching from</p>
                                    <p className='text-sm'>{fuelStation?.name}</p>
                                </div>
                            </div>

                            <div className='flex justify-between px-3 pb-3'>
                                <div>Estimated Arrival</div>
                                <p>10-15 mins</p>
                            </div>
                        </div>

                        {/* ✅ BILLING */}
                        <div className='bg-[#091328] flex flex-col gap-4 p-3 border-t border-blue-500/40'>

                            {stationFuelPrices.map((fuel) => {
                                const qty = fuelQuantities[fuel.fuelType] || 0;

                                if (qty === 0) return null;

                                const total = qty * fuel.pricePerLitre;

                                return (
                                    <div key={fuel.id} className='flex justify-between'>
                                        <div>
                                            <p>{fuel.fuelType}</p>
                                            <p className='text-sm'>
                                                {qty} × ₹{fuel.pricePerLitre}
                                            </p>
                                        </div>
                                        <p>₹{total.toFixed(2)}</p>
                                    </div>
                                );
                            })}

                            <div className='flex justify-between font-semibold text-lg'>
                                <p>Total</p>
                                <p>₹{totalPrice.toFixed(2)}</p>
                            </div>
                        </div>

                        <div className='bg-blue-100/10 p-2 rounded text-center font-semibold text-lg cursor-pointer hover:bg-blue-100/20 mt-3'>
                            Select Payment Method
                        </div>

                        <div
                            className={`bg-blue-600 p-2 rounded text-center font-semibold text-lg 
                                       ${totalPrice === 0 ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-blue-700"} mt-2`}
                        >
                            Confirm Booking
                        </div>

                        <p className='text-sm mt-2'>
                            By confirming, you agree to our terms.
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BookingPage;