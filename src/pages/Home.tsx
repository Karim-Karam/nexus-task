import {
    Container,
    Grid,
    CircularProgress,
    Box,
    Alert,
    // Typography,
} from "@mui/material";
import { motion } from "framer-motion";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import { useApi } from "../hooks/useMovies";
import Pagination from "../components/pagination";
import { useSearchStore } from "../store/searchStore";
import { useEffect, useRef } from "react";

type MovieResponse = {
    Search: { Title: string; Year: string; imdbID: string; Poster: string }[];
    totalResults: string;
    Response: "True" | "False";
    Error?: string;
};

const listVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
        },
    },
};


export default function Home() {

    const { query, year, page, setQuery, setYear, setPage } = useSearchStore();


    const { data, isLoading, error } = useApi<MovieResponse>(
        ["movies", query, page, year],
        "/",
        { s: query, page, y: year },
        Boolean(query)
    );

    const handleSearch = (newQuery: string, newYear: string) => {
        setQuery(newQuery);
        setYear(newYear);
        setPage(1);
    };
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (ref.current) {
            ref.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [page]);

    const renderContent = () => {

        const cardVariants: any = {
            hidden: {
                opacity: 0,
                scale: 0.85,
                y: 20,
            },
            visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                    duration: 0.4,
                    ease: "easeOut",
                },
            },
        };
        const containerVariants = {
            hidden: { opacity: 0 },
            visible: {
                opacity: 1,
                transition: {
                    staggerChildren: 0.3,
                },
            },
        };

        const itemVariants = {
            hidden: {
                opacity: 0,
                y: 20,
            },
            visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5 },
            },
        };

        if (!query) {
            return (
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center justify-center text-center m-4 sm:mx-auto p-6 min-h-[200px] sm:max-w-lg bg-white/10 rounded-lg shadow-lg backdrop-blur-sm "
                >
                    <motion.p
                        variants={itemVariants}
                        className="text-2xl font-semibold text-white mb-4"
                    >
                        Search for a movie to get started! 🍿
                    </motion.p>
                    <motion.p
                        variants={itemVariants}
                        className="text-lg text-gray-200"
                    >
                        Use the search bar above to find your favorite films.
                    </motion.p>
                </motion.div>
            );
        }

        if (isLoading) {
            return (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                    <CircularProgress size={60} />
                </Box>
            );
        }

        if (error || data?.Response === "False") {

            return (
                <div className="flex justify-center items-center py-0 ">
                    <motion.div
                        className="flex flex-col items-center gap-4 mx-4 sm:mx-auto  sm:min-w-md  py-6 px-12 bg-red-900/30 border border-red-500/50 rounded-xl shadow-lg shadow-red-500/10 backdrop-blur-sm "
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        role="alert"
                    >

                        <svg
                            className="w-12 h-12 text-red-400"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                        </svg>


                        <p className="text-center font-medium text-red-100">
                            {data?.Error || "An unknown error occurred. Please try again."}
                        </p>
                    </motion.div>
                </div>
            );
        }

        if (data?.Search?.length === 0) {
            return (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                    <Alert severity="info">
                        No movies found for your search.
                    </Alert>
                </Box>
            );
        }

        return (
            <motion.div variants={listVariants} initial="hidden" animate="visible">
                <Grid container spacing={4} sx={{ mt: 2, justifyContent: "center", justifySelf: "center" }} >
                    {data?.Search?.map((m) => (
                        <Grid
                            key={m.imdbID}
                            size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                            sx={{ display: "flex", justifyContent: "center", justifySelf: "center" }}
                        >
                            <motion.div variants={itemVariants} style={{ width: "100%", display: 'flex', justifyContent: 'center' }}>
                                <MovieCard
                                    id={m.imdbID}
                                    title={m.Title}
                                    posterPath={m.Poster}
                                    overview={`Released: ${m.Year}`}
                                />
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </motion.div>
        );
    };



    return (
        <Container ref={ref} maxWidth="xl" sx={{ py: 6, height: '100%', overflow: 'hidden' }}>
            <SearchBar onSearch={handleSearch} />
            {renderContent()}
            {data?.totalResults && data.Search?.length > 0 && query && (
                <div style={{ display: 'flex', justifyContent: 'center', margin: '2.5rem 0' }}>
                    <Pagination
                        count={Math.ceil(Number(data.totalResults) / 10)}
                        page={page}
                        onChange={(newPage) => setPage(newPage)}
                    />
                </div>
            )}
        </Container>
    );
}