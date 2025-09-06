import axios from 'axios';


const API_URL = import.meta.env.VITE_API_URL;


const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

if (!API_KEY) {
    console.error("OMDb API key is missing. Please set the VITE_OMDB_API_KEY environment variable.");
}

const axiosInstance = axios.create({
    baseURL: API_URL,
});


axiosInstance.interceptors.request.use(
    (config) => {

        config.params = {
            ...config.params,
            apikey: API_KEY,
        };
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;