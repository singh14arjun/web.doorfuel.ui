import { Suspense, lazy } from "react";
import { Routes, Route, BrowserRouter, useLocation, Navigate } from "react-router-dom"; import { motion, AnimatePresence } from "framer-motion";

const Home = lazy(() => import("../pages/home"));
const MainLayout = lazy(() => import("../layout/MainLayout"));
const Login = lazy(() => import("../pages/auth/login"));
const Register = lazy(() => import("../pages/auth/Register"));
const FuelStations = lazy(() => import("../pages/FuelStations"));
const FuelStationLayout = lazy(() => import("../layout/FuelStationLayout"));
const FuelStationDashboard = lazy(() => import("../pages/customer/FuelStationDashboard"));
const UserLayout = lazy(() => import("../pages/customer/UserLayout"));
const UserDashboard = lazy(() => import("../pages/customer/UserDashboard"));
const Bookings = lazy(() => import("../pages/customer/Bookings"));
const Wallet = lazy(() => import("../pages/customer/Wallet"));
const Orders = lazy(() => import("../pages/customer/Orders"));
const BookingPage = lazy(() => import("../pages/customer/BookingPage"));
const SelectPayment = lazy(() => import("../pages/customer/SelectPayment"));
const DeliveryAddress = lazy(() => import("../pages/customer/DeliveryAddress"));

const Loading = () => (
  <div className="flex flex-col justify-center items-center h-screen bg-[#f0f4ff]">
    <div className="relative">
      <div className="w-12 h-12 rounded-full border-4 border-blue-100" />
      <div
        className="absolute inset-0 w-12 h-12 rounded-full border-4 border-transparent border-t-blue-500 border-r-blue-400"
        style={{
          animation: "spinGlow 1s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        }}
      />
    </div>
    <div className="flex gap-1.5 mt-5">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
        <div
          key={i}
          className="w-2 h-2 rounded-full bg-blue-500"
          style={{
            animation: `dotPulse 1.4s ease-in-out ${i * 0.16}s infinite`,
          }}
        />
      ))}
    </div>
    <p className="mt-3 text-sm font-medium text-slate-400 animate-pulse">
      Loading...
    </p>
  </div>
);


const PageTransition = ({ children }) => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="animate-page">
      {children}
    </div>
  );
};

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const AppRoutes = () => {
  const location = useLocation();

  return (
    <Suspense fallback={<Loading />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
          </Route>

          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute>
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<PageTransition><UserDashboard /></PageTransition>} />
            <Route path="stations" element={<PageTransition><FuelStations /></PageTransition>} />
            <Route path="bookings" element={<PageTransition><Bookings /></PageTransition>} />
            <Route path="orders" element={<PageTransition><Orders /></PageTransition>} />
            <Route path="wallet" element={<PageTransition><Wallet /></PageTransition>} />
            <Route path="booking/:id" element={<PageTransition><BookingPage /></PageTransition>}>
              {/* Step 1 → Address */}
              <Route path="address" element={<PageTransition><DeliveryAddress /></PageTransition>} />

              {/* Step 2 → Payment */}
              <Route path="payment" element={<PageTransition><SelectPayment /></PageTransition>} />
            </Route>
          </Route>

          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <UserLayout />
            </ProtectedRoute>
          }>
            <Route index element={<UserDashboard />} />
            <Route path="stations" element={<FuelStations />} />
          </Route>

          <Route path="/fuel-station" element={<FuelStationLayout />}>
            <Route index element={<FuelStationDashboard />} />
            <Route path="stations" element={<FuelStations />} />
          </Route>

          <Route path="*" element={<div>Page Not Found</div>} />

        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};

const Routing = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default Routing;
