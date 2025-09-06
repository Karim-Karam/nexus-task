import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchStore } from "../store/searchStore";


const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

type SearchBarProps = {
    onSearch: (query: string, year: string) => void;
};

export default function SearchBar({ onSearch }: SearchBarProps) {

    const { query, year, setQuery, setPage } = useSearchStore();

    const [inputValue, setInputValue] = useState(query);
    const [error, setError] = useState("");

    useEffect(() => {
        const handler = setTimeout(() => {
            setQuery(inputValue);
            setPage(1);
        }, 1000);


        return () => {
            clearTimeout(handler);
        };
    }, [inputValue, setQuery]);


    const handleSearch = () => {
        if (!inputValue.trim()) {
            setError("Please enter a movie title to search.");
            return;
        }
        setError("");
        onSearch(inputValue, year);
    };

    const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        setInputValue(e.target.value);
        if (error) {
            setError("");
        }
    };


    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const years = [];
    const currentYear = new Date().getFullYear();
    for (let i = currentYear; i >= 1900; i--) { years.push(i.toString()); }

    return (
        <div className="search-bar-container">
            <motion.div
                className="search-bar-grid"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.div className="search-input-wrapper" variants={itemVariants}>

                    <div className="relative w-full">
                        <input
                            type="text"

                            className={`search-input pr-10 ${error ? 'input-error' : ''}`}
                            placeholder="Search for a movie..."
                            value={inputValue}
                            onChange={handleQueryChange}
                            onKeyPress={handleKeyPress}
                        />

                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                            <svg
                                className="w-5 h-5 text-gray-400"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                            </svg>
                        </div>
                    </div>
                    {error && <p className="error-message">{error}</p>}
                </motion.div>
            </motion.div>
        </div>
    );
}