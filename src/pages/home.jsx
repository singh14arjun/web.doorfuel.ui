import {
  Box,
  Typography,
  Container,
  Grid,
  Button,
  Card,
  CardContent
} from "@mui/material";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import { FaAppStoreIos } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { BiSolidLocationPlus } from "react-icons/bi";
import image2 from "../assets/doorFuelImage2.png";
import image1 from "../assets/doorFuelImage.png";
import { useTheme } from "../context/ThemeContext";
import HowItWorks from "./HowItWorks";
import ReviewByDriver from "./ReviewByDriver";
import Hero from "./Hero";
import { useState } from "react";

const Home = () => {
  const { isDark } = useTheme();

  const images = [
    { src: image1, alt: "Image 1" },
    { src: image2, alt: "Image 2" }
  ];

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const items = images.map((image, index) => (
    <Box
      key={index}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: 300
      }}
    >
      <img
        src={image.src}
        alt={image.alt}
        style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }}
        draggable={false}
      />
    </Box>
  ));

  return (
    <Box >

      {/* <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.5)",
          backgroundColor: isDark
            ? "var(--color-bg)"
            : "var(--color-bg-white)",
          color: isDark
            ? "var(--color-text-dark)"
            : "var(--color-text-light)"
        }}
      >
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Grid container spacing={4} alignItems="center">

            <Grid item xs={12} md={6}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    borderRadius: "20px",
                    border: "1px solid rgba(249,115,22,0.4)",
                    background: "rgba(249,115,22,0.1)",
                    px: 2,
                    py: 0.5,
                    fontSize: 12,
                    fontWeight: "bold",
                    color: "#f97316",
                    width: "fit-content"
                  }}
                >
                  🚀 24/7 Delivery Available
                </Box>

                <Typography variant="h2" fontWeight="bold">
                  Fuel Delivered to Your{" "}
                  <span style={{ color: "#06b6d4" }}>Doorstep</span>, Night or Day.
                </Typography>

                <Typography sx={{ opacity: 0.6, fontWeight: 600 }}>
                  Skip the dark, lonely station queues. Experience safe,
                  atmospheric doorstep fuel delivery.
                </Typography>

                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button
                    variant="contained"
                    sx={{
                      background: "#f97316",
                      color: "#000",
                      "&:hover": { background: "#ea580c" }
                    }}
                  >
                    Order Fuel Now
                  </Button>

                  <Button
                    variant="outlined"
                    sx={{
                      borderColor: "#f97316",
                      color: "#f97316"
                    }}
                  >
                    Become a Partner
                  </Button>
                </Box>

                <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.5)", pt: 2 }}>
                  <Typography>
                    Trusted by 15,000+ nocturnal drivers
                  </Typography>
                </Box>

              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ maxWidth: 500, mx: "auto" }}>
                <AliceCarousel
                  items={items}
                  autoPlay
                  autoPlayInterval={2000}
                  infinite
                  mouseTracking
                  disableButtonsControls
                />
              </Box>
            </Grid>

          </Grid>
        </Container>
      </Box> */}

      <Hero isUserLoggedIn={isUserLoggedIn} />
      <HowItWorks />
      <ReviewByDriver />

      {/* <div style={isDark ? { background: "var(--color-bg)", color: "var(--color-text)", py: 6, borderTop: "1px solid rgba(255, 255, 255, 0.5)" } : { background: "#3838afff", color: "white", py: 6, borderTop: "1px solid rgba(255, 255, 255, 0.5)" }}>
        <Container>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3
            }}
          >
            <Typography variant="h4">
              Ready for a <span style={{ color: "#f97316" }}>Refill ?</span>
            </Typography>

            <Typography>
              Join the thousands who never look back.
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="outlined"
                startIcon={<FaAppStoreIos />}
                sx={{ color: "white", borderColor: "white" }}
              >
                App Store
              </Button>

              <Button
                variant="outlined"
                startIcon={<IoLogoGooglePlaystore />}
                sx={{ color: "white", borderColor: "white" }}
              >
                Google Play
              </Button>
            </Box>
          </Box>
        </Container>
      </div> */}

    </Box>
  );
};

export default Home;