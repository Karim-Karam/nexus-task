import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Card, CardMedia, Typography } from "@mui/material";
import { Box } from "@mui/system";
import noImagePlaceholder from "../assets/images.png";

type MovieCardProps = {
    id: string;
    title: string;
    posterPath: string;
    overview: string;
};

export default function MovieCard({ id, title, posterPath, overview }: MovieCardProps) {
    const navigate = useNavigate();

    return (
        <motion.div
            whileHover={{ scale: 1.05, y: -5, boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)" }}
            transition={{ duration: 0.3 }}
            onClick={() => navigate(`/movie/${id}`)}
            style={{ cursor: "pointer" }}
        >
            <Card
                sx={{
                    borderRadius: "12px",
                    overflow: "hidden",
                    maxWidth: 300,
                    minWidth: 300,
                    position: "relative",
                    height: 450,
                    "&:hover .overlay": {
                        opacity: 1,
                    },
                    "&:hover .overlay-content": {
                        transform: "translateY(0)",
                        opacity: 1,
                    },
                }}
            >
                <CardMedia
                    component="img"
                    height="450"
                    image={posterPath && posterPath !== "N/A" ? posterPath : noImagePlaceholder}
                    alt={title}
                    sx={{
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                        position: "absolute",
                        top: 0,
                        left: 0,
                    }}
                />
                <Box
                    className="overlay"
                    sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        background: "linear-gradient(to top, rgba(0,0,0,0.9) 20%, rgba(0,0,0,0) 60%)",
                        opacity: 0,
                        transition: "opacity 0.3s ease-in-out",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        p: 2,
                        color: "white",
                        zIndex: 2,
                        pointerEvents: "none",
                    }}
                >

                    <Box
                        className="overlay-content"
                        sx={{
                            transform: "translateY(20px)",
                            opacity: 0,
                            transition: "transform 0.4s ease-out, opacity 0.4s ease-out",
                            pointerEvents: "auto",
                        }}
                    >
                        <Typography
                            gutterBottom
                            variant="h6"
                            component="div"
                            sx={{
                                fontWeight: "bold",
                                lineHeight: 1.2,
                                marginBottom: 1,
                            }}
                        >
                            {title}
                        </Typography>
                        {overview && overview.trim() && (
                            <Typography
                                variant="body2"
                                sx={{
                                    opacity: 0.9,
                                    display: "-webkit-box",
                                    WebkitBoxOrient: "vertical",
                                    WebkitLineClamp: 3,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    lineHeight: 1.4,
                                }}
                            >
                                {overview}
                            </Typography>
                        )}
                    </Box>
                </Box>
            </Card>
        </motion.div>
    );
}