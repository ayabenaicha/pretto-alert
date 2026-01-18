import { searchPlaces } from "@pretto/places";

/**
 * Service de recherche de villes
 * AUCUN JSX ici
 */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];

  try {
    const results = await searchPlaces(query, { limit: 10 });
    return Array.isArray(results) ? results : [];
  } catch (error) {
    console.error("Erreur searchPlaces:", error);
    return [];
  }
}
