const DEFAULT_API_URL = "https://renteaze-d1cc8b293660.herokuapp.com";

export const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/$/, "");
export const placesURL = `${API_URL}/places`;