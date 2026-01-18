import { useEffect, useRef, useState } from "react";

import CardFrame from "@/ui/CardFrame/CardFrame";
import SectionTitle from "@/ui/SectionTitle/SectionTitle";
import InlineLink from "@/ui/InlineLink/InlineLink";
import Tag from "@/ui/Tag/Tag";

import { searchCities } from "@/services/places.service";

import "./LocationSection.css";

/**
 * LocationSection
 * Permet de sélectionner une ou plusieurs villes
 * via la librairie @pretto/places.
 */
export default function LocationSection() {
  // villes sélectionnées
  const [cities, setCities] = useState([
    { label: "Lyon (69007)" },
  ]);

  // état UI
  const [isAdding, setIsAdding] = useState(false);

  // recherche
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const inputRef = useRef(null);

  // focus automatique quand l’input apparaît
  useEffect(() => {
    if (isAdding) {
      inputRef.current?.focus();
    }
  }, [isAdding]);

  // recherche via le service
  useEffect(() => {
    let active = true;

    async function fetchCities() {
      try {
        const data = await searchCities(query);
        if (active) setResults(data);
      } catch {
        if (active) setResults([]);
      }
    }

    if (query.length >= 2) {
      fetchCities();
    } else {
      setResults([]);
    }

    return () => {
      active = false;
    };
  }, [query]);

  // clic sur “Ajouter”
  const handleAddClick = () => {
    setIsAdding(true);
    setQuery("");
    setResults([]);
  };

  // sélection d’une ville
  const handleSelect = (item) => {
    const label = item.label.replace(/ (\d{5})$/, " ($1)");

    const alreadyExists = cities.some((c) => c.label === label);
    if (alreadyExists) {
      setIsAdding(false);
      setQuery("");
      setResults([]);
      return;
    }

    setCities((prev) => [...prev, { label }]);
    setIsAdding(false);
    setQuery("");
    setResults([]);
  };

  // suppression d’une ville
  const handleRemove = (label) => {
    setCities((prev) => prev.filter((c) => c.label !== label));
  };

  return (
    <CardFrame>
      <SectionTitle>Localisation</SectionTitle>

      <div className="location__pills">
        {cities.map((city) => (
          <Tag
            key={city.label}
            label={city.label}
            onRemove={() => handleRemove(city.label)}
          />
        ))}
      </div>

      {!isAdding ? (
        <div className="location__add">
          <InlineLink onClick={handleAddClick}>Ajouter</InlineLink>
        </div>
      ) : (
        <div className="location__search">
          <input
            ref={inputRef}
            className="location__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une ville..."
            aria-label="Rechercher une ville"
          />

          {results.length > 0 && (
            <div className="location__dropdown">
              {results.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="location__item"
                  onClick={() => handleSelect(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </CardFrame>
  );
}
