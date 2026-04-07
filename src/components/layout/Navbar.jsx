import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box
} from "@mui/material";
import { BsFillFuelPumpFill } from "react-icons/bs";
import { CiDark, CiLight } from "react-icons/ci";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();

  const handleToggle = () => {
    toggleTheme();
    document.documentElement.classList.toggle("dark");
  };

  // Animation variants
  const navVariant = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  const itemVariant = {
    hidden: { y: -20, opacity: 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: { delay: i * 0.15 }
    })
  };

  return (
    <motion.div variants={navVariant} initial="hidden" animate="visible" className="sticky top-0 z-50" >
      <AppBar
        position="sticky"
        sx={{
          background: isDark
            ? "var(--bg-primary)"
            : "var(--bg-primary)",
          color: "var(--color-text)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 4px 20px rgba(0,0,0,0.3)"
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

          {/* Logo */}
          <Link to="/" style={{ textDecoration: "none" }}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <BsFillFuelPumpFill
                  style={{
                    background: "#f97316",
                    padding: "4px",
                    fontSize: "32px",
                    borderRadius: "6px",
                    color: "black"
                  }}
                />
                <Typography
                  variant="h6"
                  fontWeight="bold"
                  sx={{ color: "var(--color-text)" }}
                >
                  Door<span style={{ color: "#fb923c" }}>Fuel</span>
                </Typography>
              </Box>
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 4,
              alignItems: "center"
            }}
          >
            {["How it works", "Fuel Stations", "Support"].map((item, i) => (
              <motion.div
                key={item}
                custom={i}
                variants={itemVariant}
                initial="hidden"
                animate="visible"
              >
                <Button
                  color="inherit"
                  component={item === "Fuel Stations" ? Link : "button"}
                  to={item === "Fuel Stations" ? "/fuel-station/stations" : undefined}
                  onClick={() =>
                    item === "Support" &&
                    document
                      .getElementById("footer")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  sx={{
                    color: `${isDark ? "var(--text-primary)" : "var(--text-primary)"}`,
                    position: "relative",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      transition: "0.2s"
                    }
                  }}
                >
                  {item}
                </Button>
              </motion.div>
            ))}
          </Box>

          {/* Right Section */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button color="inherit" component={Link} to="/login" sx={{
                color: `${isDark ? "var(--text-primary)" : "var(--text-primary)"}`,
              }}>
                Login
              </Button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="contained"
                sx={{
                  background: "#165ef9ff",
                  color: "black",
                  fontWeight: "bold",
                  "&:hover": {
                    background: "#ea580c"
                  }
                }}
              >
                Order Fuel
              </Button>
            </motion.div>

            {/* Theme Toggle */}
            <IconButton onClick={handleToggle} color="inherit">
              <motion.div
                key={isDark}
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: 180, opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {isDark ? (
                  <CiLight
                    style={{
                      fontSize: "26px",
                      background: "#facc15",
                      borderRadius: "50%",
                      padding: "4px",
                      color: "black"
                    }}
                  />
                ) : (
                  <CiDark style={{
                    fontSize: "26px", background: "#050e38ff",
                    borderRadius: "50%", padding: "4px", color: "white"
                  }} />
                )}
              </motion.div>
            </IconButton>

            {/* Mobile Menu */}
            <motion.div whileTap={{ scale: 0.9 }}>
              <IconButton
                sx={{ display: { md: "none" } }}
                color="inherit"
              >
                <GiHamburgerMenu />
              </IconButton>
            </motion.div>
          </Box>
        </Toolbar>
      </AppBar>
    </motion.div>
  );
};

export default Navbar;