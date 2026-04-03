import { Formik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import { FaUser, FaEnvelope, FaPhone, FaLock, FaImage } from "react-icons/fa";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  const registerSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phoneNumber: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    profileImage: Yup.string().required("Profile image URL required"),
    userRole: Yup.string().required("Select a role"),
  });

  const handleRegister = (values) => {
    console.log("Register Data:", values);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-10">
      <div className="w-full max-w-lg bg-gray-900 border border-orange-500/40 rounded-xl shadow-[0_0_25px_#f97316] p-8">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-6 justify-center">
          <BsFillFuelPumpFill className="bg-orange-500 p-2 text-4xl rounded text-black shadow-[0_0_15px_#f97316]" />
          <p className="font-bold text-xl text-orange-400">DoorFuel</p>
        </div>

        <h1 className="text-2xl text-white font-bold text-center mb-6">
          Create Account
        </h1>

        <Formik
          initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            phoneNumber: "",
            password: "",
            profileImage: "",
            userRole: "",
          }}
          validationSchema={registerSchema}
          onSubmit={handleRegister}
          enableReinitialize
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
          }) => (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
              autoComplete="off"
            >
              {/* First Name */}
              <div>
                <div className="flex items-center border border-orange-500/40 rounded bg-black p-2">
                  <FaUser className="text-orange-400 mr-2" />
                  <input
                    type="text"
                    name="firstName"
                    placeholder="First Name"
                    value={values.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="bg-transparent outline-none text-white w-full"
                  />
                </div>
                {errors.firstName && touched.firstName && (
                  <p className="text-red-400 text-sm">{errors.firstName}</p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <div className="flex items-center border border-orange-500/40 rounded bg-black p-2">
                  <FaUser className="text-orange-400 mr-2" />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Last Name"
                    value={values.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="bg-transparent outline-none text-white w-full"
                  />
                </div>
                {errors.lastName && touched.lastName && (
                  <p className="text-red-400 text-sm">{errors.lastName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <div className="flex items-center border border-orange-500/40 rounded bg-black p-2">
                  <FaEnvelope className="text-orange-400 mr-2" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    autoComplete="off"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="bg-transparent outline-none text-white w-full"
                  />
                </div>
                {errors.email && touched.email && (
                  <p className="text-red-400 text-sm">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <div className="flex items-center border border-orange-500/40 rounded bg-black p-2">
                  <FaPhone className="text-orange-400 mr-2" />
                  <input
                    type="text"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    value={values.phoneNumber}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="bg-transparent outline-none text-white w-full"
                  />
                </div>
                {errors.phoneNumber && touched.phoneNumber && (
                  <p className="text-red-400 text-sm">{errors.phoneNumber}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center border border-orange-500/40 rounded bg-black p-2">
                  <FaLock className="text-orange-400 mr-2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={values.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="bg-transparent outline-none text-white w-full"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-orange-400"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>

                {errors.password && touched.password && (
                  <p className="text-red-400 text-sm">{errors.password}</p>
                )}
              </div>

              {/* Profile Image */}
              <div>
                <div className="flex items-center border border-orange-500/40 rounded bg-black p-2">
                  <FaImage className="text-orange-400 mr-2" />
                  <input
                    type="text"
                    name="profileImage"
                    placeholder="Profile Image URL"
                    value={values.profileImage}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="bg-transparent outline-none text-white w-full"
                  />
                </div>
                {errors.profileImage && touched.profileImage && (
                  <p className="text-red-400 text-sm">{errors.profileImage}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <select
                  name="userRole"
                  value={values.userRole}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-black border border-orange-500/40 text-white"
                >
                  <option value="">Select Role</option>
                  <option value="CUSTOMER">Customer</option>
                  <option value="FUEL_MANAGER">Fuel Manager</option>
                  <option value="ADMIN">Admin</option>
                </select>

                {errors.userRole && touched.userRole && (
                  <p className="text-red-400 text-sm">{errors.userRole}</p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="bg-orange-500 text-black py-2 rounded font-semibold shadow-[0_0_15px_#f97316] hover:shadow-[0_0_25px_#f97316] transition"
              >
                Register
              </button>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default Register;
