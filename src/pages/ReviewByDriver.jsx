import { Box, Typography, Container, Grid, Button, Card, CardContent, Rating } from "@mui/material";
import { useTheme } from "../context/ThemeContext";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
const ReviewByDriver = () => {
    const { isDark } = useTheme();
    const data = [
        {
            name: "John Doe",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            post: "Driver",
            rating: 5,
            star: "★★★★★",
            review: "Great service! The fuel was delivered on time and the driver was very professional."

        },
        {
            name: "Jane Smith",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            post: "Driver",
            rating: 4,
            star: "★★★★☆",
            review: "Good service. The fuel was delivered on time and the driver was very professional."
        },
        {
            name: "Bob Johnson",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            post: "Driver",
            rating: 3,
            star: "★★★☆☆",
            review: "Average service. The fuel was delivered on time and the driver was very professional."
        },
        {
            name: "Alice Williams",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            post: "Driver",
            rating: 2,
            star: "★★☆☆☆",
            review: "Poor service. The fuel was delivered on time and the driver was very professional."
        },
        {
            name: "Mike Brown",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=81",
            post: "Driver",
            rating: 1,
            star: "★☆☆☆☆",
            review: "Terrible service. The fuel was delivered on time and the driver was very professional."
        }
    ]

    const responsive = {
        0: { items: 1 },
        768: { items: 2 },
        1024: { items: 3 },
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
            className={` py-10 ${isDark ? "text-black" : "text-white"} px-6 md:px-20 lg:px-40`}>
            <div className="flex flex-col items-center justify-center pb-10">
                <h1 className={`text-3xl font-bold ${isDark ? "text-white" : "text-black"}`}>Loved By <span className="text-orange-500">Drivers</span></h1>
            </div>
            <AliceCarousel
                responsive={responsive}
                items={data.map((item, index) => (
                    <Box key={index} sx={{ px: 2, my: 2 }}>
                        <Card
                            sx={{
                                borderRadius: 3,
                                p: 1,
                                height: "100%",
                                background: isDark ? "#1b1b24" : "#f3f4f6",
                                color: isDark ? "white" : "black",
                                border: "1px solid rgba(249,115,22,0.3)",
                                boxShadow: "0 0 10px rgba(249,115,22,0.2)",
                                transition: "0.3s",
                                "&:hover": {
                                    boxShadow: "0 0 20px rgba(249,115,22,0.5)",
                                    transform: "translateY(-5px)"
                                }
                            }}
                        >
                            <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

                                <Rating name="read-only" value={item.rating} readOnly sx={{ color: "#f97316", fontSize: 18 }} />

                                <Typography sx={{ opacity: 0.8 }}>
                                    {item.review}
                                </Typography>

                                <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
                                    <Box
                                        component="img"
                                        src={item.image}
                                        alt={item.name}
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: "50%"
                                        }}
                                    />

                                    <Box>
                                        <Typography fontWeight="bold">
                                            {item.name}
                                        </Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.7 }}>
                                            {item.post}
                                        </Typography>
                                    </Box>
                                </Box>

                            </CardContent>
                        </Card>
                    </Box>
                ))}
                autoPlayInterval={5000}
                autoPlay
                infinite
                mouseTracking
                disableButtonsControls
                disableDotsControls
            />
        </div>

    );
};
export default ReviewByDriver;