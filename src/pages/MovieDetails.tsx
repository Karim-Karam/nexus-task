import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useApi } from "../hooks/useMovies";

type Rating = {
    Source: string;
    Value: string;
};

type MovieDetailsType = {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
    Plot: string;
    Genre: string;
    Director: string;
    Writer: string;
    Actors: string;
    Rated: string;
    Released: string;
    Runtime: string;
    Awards: string;
    Ratings: Rating[];
    BoxOffice: string;
    Response: string;
};


const MetaChip = ({ text }: { text: string | undefined }) => (
    <span className="bg-slate-700 text-cyan-300 text-xs font-semibold px-3 py-1 rounded-full">
        {text || 'N/A'}
    </span>
);

const DetailItem = ({ label, value }: { label: string; value: string | undefined }) => (
    <p className="mt-2 text-gray-300">
        <span className="font-bold text-white">{label}:</span> {value || 'N/A'}
    </p>
);

const LoadingSpinner = () => (
    <div className="flex justify-center items-center min-h-[70vh]">
        <svg
            className="animate-spin h-12 w-12 text-cyan-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            ></circle>
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
        </svg>
    </div>
);


export default function MovieDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { data, isLoading, error } = useApi<MovieDetailsType>(
        ["movie", id ?? ''],
        "/",
        { i: id },
        Boolean(id)
    );

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, staggerChildren: 0.05 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: { opacity: 1, y: 0 },
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error || !data || data.Response === "False") {
        return (
            <div className="flex flex-col items-center justify-center gap-4 p-4 min-h-[70vh]">
                <div role="alert" className="bg-red-900 border border-red-700 text-red-200 p-4 rounded-lg text-center shadow-lg">
                    <p className="font-bold">Error</p>
                    <p>Failed to load movie details. The movie may not exist or the server is unavailable.</p>
                </div>
                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-colors"
                >
                    <ArrowBackIcon />
                    Return to Home
                </button>
            </div>
        );
    }

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-5xl mx-auto p-4 md:p-6 my-8"
        >
            <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2 mb-6 text-cyan-400 hover:text-cyan-300 transition-colors font-semibold"
            >
                <ArrowBackIcon />
                Return to Search
            </button>

            <div className="bg-slate-900/70 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl overflow-hidden p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    <motion.div variants={itemVariants} layoutId={id} className="mx-auto md:mx-0 flex-shrink-0">
                        <img
                            src={data.Poster !== "N/A" ? data.Poster : "/placeholder.png"}
                            alt={`Poster for ${data.Title}`}
                            className="w-64 md:w-80 h-auto object-cover rounded-xl shadow-lg shadow-black/40"
                        />
                    </motion.div>

                    <div className="flex-grow">
                        <motion.div variants={itemVariants}>
                            <h1 className="text-4xl md:text-5xl font-bold text-white">
                                {data.Title}
                                <span className="ml-3 text-3xl font-light text-gray-400">({data.Year})</span>
                            </h1>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex flex-wrap gap-2 my-4">
                            <MetaChip text={data.Rated} />
                            <MetaChip text={data.Runtime} />
                            {data.Genre?.split(', ').map(genre => <MetaChip key={genre} text={genre} />)}
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 my-5">
                            {data.Ratings?.map((rating) => (
                                <div key={rating.Source} className="bg-slate-800 p-3 rounded-lg text-center">
                                    <span className="text-xs text-gray-400 block">{rating.Source}</span>
                                    <p className="text-lg font-bold text-white">{rating.Value}</p>
                                </div>
                            ))}
                        </motion.div>

                        <motion.div variants={itemVariants}>
                            <h2 className="text-2xl font-semibold text-white mt-4">Plot</h2>
                            <p className="mt-1 text-gray-300 leading-relaxed">{data.Plot}</p>
                        </motion.div>

                        <hr className="my-6 border-slate-700" />

                        <motion.div variants={itemVariants}>
                            <DetailItem label="Director" value={data.Director} />
                            <DetailItem label="Writer" value={data.Writer} />
                            <DetailItem label="Actors" value={data.Actors} />
                            <DetailItem label="Released" value={data.Released} />
                            <DetailItem label="Box Office" value={data.BoxOffice} />
                            <DetailItem label="Awards" value={data.Awards} />
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

const ArrowBackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
    </svg>
);