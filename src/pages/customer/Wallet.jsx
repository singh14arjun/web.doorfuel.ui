import React from 'react'
import { BiHistory, BiMinusCircle, BiPlusCircle, BiPointer, BiRupee, BiWallet } from 'react-icons/bi'
import { useTheme } from '../../context/ThemeContext'
import { CiGift } from 'react-icons/ci'
import { BsFillFuelPumpFill } from "react-icons/bs";

const Wallet = () => {
    const { isDark } = useTheme()
    return (
        <div className="flex flex-col gap-5 p-5" style={{
            backgroundColor: isDark ? "var(--color-bg-secondary)" : "var(--color-bg-white)",

        }}>
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                    <p className="text-6xl font-bold" style={{ color: isDark ? "var(--color-text)" : "var(--color-text-dark)" }}>Digital <span className="text-blue-600">Wallet</span></p>
                    <BiWallet size={50} />
                </div>
                <p className="text-gray-500 text-xl">Manage your fuel credits, linked payment methods, and monitor your transaction flow in real-time.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="col-span-9 items-center justify-between bg-[#111c34] p-5 rounded-lg">
                    <div className="flex items-center justify-between w-full gap-2 pb-10">
                        <div className='flex flex-col justify-between gap-2'>
                            <p>Current Balance</p>
                            <p className='text-8xl font-bold flex items-center gap-1'><BiRupee size={100} className='text-blue-600' />1000</p>
                        </div>
                        <div className="flex items-center gap-2 bg-orange-500/10 py-2 px-4 rounded-full border border-orange-500">
                            <p>+12.5% this month</p>

                        </div>

                    </div>
                    <div className="flex items-center gap-2">
                        <button className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full'><BiPlusCircle />Top Up</button>
                        <button className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full'><BiMinusCircle />Withdraw</button>
                        <button className='flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full'><BiHistory />Transaction History</button>
                    </div>
                </div>
                <div className="col-span-3 flex flex-col gap-5">
                    <div className='bg-[#111c34] rounded-2xl p-4 flex flex-col gap-2 border-l-10 border-amber-400'>
                        <div className='flex items-center gap-2'>
                            <div className=' p-2 rounded-full'>
                                <BsFillFuelPumpFill size={30} />
                            </div>
                            <div className='flex flex-col justify-between gap-2'>
                                <p className='text-2xl font-bold'>Fuell Reserve</p>
                                <p className='text-xl font-bold text-gray-500'>55.3 Liters</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-2'>
                            <progress max={100} value={55.3} className='w-full h-2 rounded-full'></progress>
                            <p className='text-gray-500'>55%</p>
                        </div>
                    </div>
                    <div className='bg-[#111c34] rounded-2xl p-4 flex items-center gap-2 border-l-10 border-violet-400'>
                        <div className=' p-2 rounded-full'>
                            <CiGift size={30} />
                        </div>
                        <div className='flex flex-col justify-between gap-2'>
                            <p className='text-2xl font-bold'>Rewards</p>
                            <p className='text-xl font-bold'>1345 pts</p>
                        </div>
                    </div>
                </div>
            </div>

        </div >
    )
}

export default Wallet

