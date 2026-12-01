import axios from 'axios';

// En production : adresse du backend Vercel. En local : localhost.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/projects`;

export const getProjects = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error) {
        console.error("Erreur lors de la récupération des projets", error);
        return [];
    }
};