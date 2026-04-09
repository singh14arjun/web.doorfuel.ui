import React from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { useTheme } from "../context/ThemeContext";
import { motion } from "framer-motion";
import image1 from "../assets/doorFuelImage.png";
import image2 from "../assets/doorFuelImage2.png";
import { useNavigate } from "react-router-dom";

const Hero = ({ isUserLoggedIn }) => {
    const { isDark } = useTheme();
    const navigate = useNavigate();

    const images = [
        { src: image1, alt: "Image 1" },
        { src: image2, alt: "Image 2" }
    ];

    const items = images.map((image, index) => (
        <div
            key={index}
            className="flex items-center justify-center h-[250px] md:h-[350px]"
        >
            <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full rounded-lg"
                draggable={false}
            />
        </div>
    ));

    // Parent (controls stagger)
    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    // Child animation
    const item = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <div
            style={{
                background: isDark
                    ? "var(--bg-primary)"
                    : "var(--bg-secondary)",
                color: isDark
                    ? "var(--color-text-light)"
                    : "var(--color-text-dark)"
            }}
        >
            <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col gap-5"
                    >

                        <motion.div variants={item}>
                            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange-500">
                                🚀 24/7 Delivery Available
                            </div>
                        </motion.div>

                        <motion.h1
                            variants={item}
                            className="text-3xl md:text-5xl font-bold leading-tight"
                        >
                            Fuel Delivered to Your{" "}
                            <span className="text-cyan-500">Doorstep</span>, Night or Day.
                        </motion.h1>

                        <motion.p variants={item} className="opacity-70 font-semibold">
                            Skip the dark, lonely station queues. Experience safe,
                            atmospheric doorstep fuel delivery.
                        </motion.p>

                        <motion.div
                            variants={item}
                            className="flex flex-wrap gap-3"
                        >
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-orange-500 text-black px-4 py-2 rounded font-semibold shadow-[0_0_10px_#f97316]"
                                onClick={isUserLoggedIn ? () => navigate("/dashboard") : () => navigate("/login")}
                            >
                                Order Fuel Now
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="border border-orange-500 text-orange-500 px-4 py-2 rounded font-semibold hover:bg-orange-500 hover:text-black transition"
                            >
                                Become a Partner
                            </motion.button>
                        </motion.div>

                        <motion.div
                            variants={item}
                            style={{
                                color: isDark ? "var(--text-secondary)" : "var(--text-primary)"
                            }}
                            className={`border-t  pt-3 text-sm opacity-70`}
                        >
                            Trusted by 15,000+ nocturnal drivers
                        </motion.div>

                    </motion.div>


                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
                        className="w-full max-w-md mx-auto"
                    >
                        <AliceCarousel
                            items={items}
                            autoPlay
                            autoPlayInterval={2000}
                            infinite
                            mouseTracking
                            disableButtonsControls
                            disableDotsControls
                        />
                    </motion.div>

                </div>
            </section>
        </div>
    );
};

export default Hero;