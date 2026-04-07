import React from 'react'
import { BiSolidLocationPlus } from 'react-icons/bi'
import { useTheme } from '../context/ThemeContext'
import { CiDeliveryTruck } from 'react-icons/ci';
import { BsFuelPump } from 'react-icons/bs';

const HowItWorks = () => {
    const { isDark } = useTheme();

    const data = [
        {
            icon: <BiSolidLocationPlus className="bg-cyan-900 text-4xl rounded text-cyan-500 p-1" />,
            title: "Digital",
            subtitle: "Pin",
            description: "Precision GPS location mapping for even the most hidden parking spots"
        },
        {
            icon: <BsFuelPump className="bg-cyan-900 text-4xl rounded text-cyan-500 p-1" />,
            title: "Fuel",
            subtitle: "Selection",
            description: "Choose octane levels or eco-diesels through our ultra-smooth interface. 0"
        },
        {
            icon: <CiDeliveryTruck className="bg-cyan-900 text-4xl rounded text-cyan-500 p-1" />,
            title: "Certified",
            subtitle: "Drop",
            description: "Fully encrypted transaction and safe-fill procedures for total peace of mind."
        }
    ]

    return (
        <div
            style={{
                background: isDark
                    ? "var(--bg-primary)"
                    : "var(--bg-primary)",
                color: isDark
                    ? "var(--color-text-light)"
                    : "var(--color-text-dark)"
            }}
        >
            <section className="mx-auto  gap-5 max-w-7xl items-center  px-6 py-20 lg:px-10 animate-fade-in delay-600">
                <h3 className={`${isDark ? "text-white" : "text-black"} text-center text-3xl font-bold`}>
                    Seamless <span className="text-orange-500"> Integration</span>
                </h3>
                <p className={`${isDark ? "text-white" : "text-black"} text-center pb-10 pt-5 font-semibold text-xl`}>
                    Our high-tech platform ensures your fuel arrives safely without you
                    lifting a finger.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 ">
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className="rounded bg-[#1b1b24] p-4 flex flex-col gap-4 
                            shadow-[0_0_20px_rgba(249,115,22,0.9)]
                            hover:shadow-[0_0_30px_rgba(249,115,22,0.9)]
                            transition-all duration-300 animate-fade-in delay-900">
                            <div>
                                {item.icon}
                            </div>
                            <div className="text-2xl font-bold text-white">
                                {item.title} <span className="text-orange-500">{item.subtitle}</span>
                            </div>
                            <div className="text-white/50">
                                {item?.description}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div >
    )
}

export default HowItWorks