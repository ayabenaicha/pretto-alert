import PrimaryButton from "@/ui/PrimaryButton/PrimaryButton";
import InlineLink from "@/ui/InlineLink/InlineLink";
import "./AlertActions.css";


/**
 * AlertActions
 * Contient les actions finales du formulaire :
 * - Enregistrer les modifications
 * - Supprimer l’alerte
 */
export default function AlertActions() {
  const handleSave = () => {
    alert("Sauvegarder les modifications");
  };

  const handleDelete = () => {
    alert("Supprimer l’alerte");
  };

  return (
    <div className="alert-actions">
      <PrimaryButton onClick={handleSave}>
        Enregistrer
      </PrimaryButton>

      <InlineLink onClick={handleDelete}>
        Supprimer l’alerte
      </InlineLink>
    </div>
  );
}
