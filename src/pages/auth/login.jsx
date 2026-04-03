import { Formik } from "formik";
import React, { useState } from "react";
import { BsFillFuelPumpDieselFill, BsFillFuelPumpFill } from "react-icons/bs";
import { FiEye, FiEyeOff } from "react-icons/fi";
import * as Yup from "yup";
import useCaptcha from "../../hooks/customCaptacha";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import {
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  InputAdornment,
  IconButton
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import jio from "../../assets/jio.avif";
import hp from "../../assets/hp.webp";
import indianoil from "../../assets/indianOil.jpg";
import { users } from "../../data/user";

const Login = () => {
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const generateCaptcha = useCaptcha;

  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [userCaptcha, setUserCaptcha] = useState("");
  const [captchaError, setCaptchaError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loginForm = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string().required("Password is required"),
    checkBox: Yup.boolean().oneOf([true], "You must accept terms"),
  });

  const handleLogin = (values) => {
    if (userCaptcha !== captcha) {
      setCaptchaError("Invalid captcha");
      setCaptcha(generateCaptcha());
      setUserCaptcha("");
      return;
    }
    const user = users.find((user) => user.email === values.email && user.password === values.password);
    if (!user) {
      setCaptchaError("Invalid email or password");
      return;
    }
    else if (user.role === "user") {
      navigate("/user/dashboard");
    }
    else if (user.role === "admin") {
      navigate("/admin/dashboard");
    }
    setCaptchaError("");
    console.log("Login Data:", values);
  };



  const items = [
    <div className="w-full h-[80vh]" data-value={1}>
      <img src={jio} className="w-full h-full object-cover opacity-40" />
    </div>,
    <div className="w-full h-[80vh]" data-value={2}>
      <img src={hp} className="w-full h-full object-cover opacity-40" />
    </div>,
    <div className="w-full h-[80vh]" data-value={3}>
      <img src={indianoil} className="w-full h-full object-cover opacity-40" />
    </div>,
  ];

  return (
    <div
      style={{
        backgroundColor: isDark ? "var(--color-bg-secondary)" : undefined,
        color: isDark ? "var(--color-text)" : "var(--color-text-light)"
      }}
      className={`hidden md:flex flex-col gap-10 p-10 justify-center 
    ${!isDark ? "bg-gradient-to-tr from-black via-gray-900 to-black" : ""}
  `}
    >
      <div className="grid md:grid-cols-2 min-h-screen p-6 md:p-20">
        <div className="relative w-full h-full">

          <AliceCarousel
            mouseTracking
            items={items}
            controlsStrategy="alternate"
            disableDotsControls
            disableButtonsControls
            autoPlay
            autoPlayInterval={1000}
            infinite
          />

          <div className="absolute inset-0 bg-black/20 z-[1]" />

          <div className="absolute inset-0 flex flex-col gap-6 justify-center px-10 z-10 max-w-xl">

            <div className="flex items-center gap-2">
              <BsFillFuelPumpFill className="bg-orange-500 p-2 text-5xl rounded text-black shadow-[0_0_20px_#f97316]" />
              <p className="font-bold text-2xl text-orange-400">DoorFuel</p>
            </div>

            <div className="text-4xl md:text-5xl font-bold leading-tight">
              THE FUTURE OF ENERGY{" "}
              <span className="text-orange-400 drop-shadow-[0_0_10px_#f97316]">
                DELIVERED.
              </span>
            </div>

            <div className="max-w-md font-semibold" style={{

              color: isDark ? "var(--color-text-dark)" : "var(--color-text-light)"
            }}>
              High-performance refueling infrastructure at your fingertips.
              Seamless doorstep delivery for modern fleets and individuals.
            </div>

          </div>
        </div>

        <div className="flex items-center justify-center">
          <div
            style={{
              backgroundColor: isDark
                ? "var(--color-bg-secondary)"
                : "transparent",
              color: isDark ? "var(--color-text)" : "var(--color-text-light)",
            }}
            className="w-full max-w-md p-8  border border-orange-500/40 rounded-xl shadow-[0_0_25px_#f97316]"
          >
            <div className="flex items-center gap-2 mb-6">
              <BsFillFuelPumpDieselFill className="text-3xl text-orange-400" />
              <span className="text-xl font-bold text-orange-400">
                DoorFuel
              </span>
            </div>

            <div className="mb-6">
              <h1 className="text-2xl font-bold">Sign In</h1>
              <p
                style={{
                  color: isDark ? "var(--color-text)" : "#ffffff/10",
                }}
              >
                Secure access to your refueling dashboard.
              </p>
            </div>

            <Formik
              initialValues={{ email: "", password: "", checkBox: false }}
              validationSchema={loginForm}
              onSubmit={handleLogin}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
              }) => (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                  <div className="flex flex-col">
                    <label className="text-sm mb-1">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`px-4 py-2 rounded-md border outline-none transition-all
            ${touched.email && errors.email
                          ? "border-red-500"
                          : "border-gray-300 focus:border-orange-500"
                        }
          `}
                      placeholder="Enter email"
                    />
                    {touched.email && errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <label className="text-sm mb-1">Password</label>

                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-4 py-2 rounded-md border outline-none pr-10
              ${touched.password && errors.password
                            ? "border-red-500"
                            : "border-gray-300 focus:border-orange-500"
                          }
            `}
                        placeholder="Enter password"
                      />

                      <div
                        className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                      </div>
                    </div>

                    {touched.password && errors.password && (
                      <p className="text-red-400 text-sm mt-1">{errors.password}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="checkBox"
                      checked={values.checkBox}
                      onChange={handleChange}
                      className="w-4 h-4"
                    />
                    <label className="text-sm">Agree Terms and Services</label>
                  </div>

                  {errors.checkBox && touched.checkBox && (
                    <p className="text-red-400 text-sm">{errors.checkBox}</p>
                  )}

                  <div className="flex gap-2 items-center">
                    <div className="font-bold tracking-widest text-lg bg-black border border-orange-500 px-4 py-2 rounded text-orange-400 shadow-[0_0_10px_#f97316]">
                      {captcha}
                    </div>

                    <input
                      type="text"
                      value={userCaptcha}
                      onChange={(e) => setUserCaptcha(e.target.value)}
                      placeholder="Enter Captcha"
                      className="w-full px-4 py-2 rounded-md border border-gray-300 outline-none focus:border-orange-500"
                    />
                  </div>

                  {captchaError && (
                    <p className="text-red-400 text-sm">{captchaError}</p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2 rounded-md bg-orange-500 text-black font-semibold hover:bg-orange-600 transition-all cursor-pointer"
                  >
                    Sign In
                  </button>

                </form>
              )}
            </Formik>
            <div className="my-5">
              <span
                className="text-center mt-4 block"
                style={{
                  color: isDark ? "var(--color-text)" : "#ffffff/10",
                }}
              >
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="text-orange-500 font-medium hover:underline"
                >
                  Sign Up
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
};

export default Login;
