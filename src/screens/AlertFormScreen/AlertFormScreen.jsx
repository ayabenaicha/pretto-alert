import "./AlertFormScreen.css";

import AlertActions from "@/components/AlertActions/AlertActions";
import PropertyTypeSection from "@/components/PropertyTypeSection/PropertyTypeSection";
import SaleTypeSection from "@/components/SaleTypeSection/SaleTypeSection";
import LocationSection from "@/components/LocationSection/LocationSection";
// LocationSection plus tard
/**
 * AlertFormScreen
 * Écran principal de configuration de l’alerte.
 */
export default function AlertFormScreen() {
  return (
    <div className="alert-form-container">
      <h1 className="alert-form-title">Paramétrez votre alerte</h1>

      {/* Localisation ) */}
      <LocationSection />

      {/* Type de bien */}
      <PropertyTypeSection />

      {/* Type de vente */}
      <SaleTypeSection />
      <AlertActions />
    </div>
  );
}
