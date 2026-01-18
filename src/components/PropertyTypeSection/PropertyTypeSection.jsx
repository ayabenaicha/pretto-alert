import { useState } from "react";
import CardFrame from "@/ui/CardFrame/CardFrame";
import SectionTitle from "@/ui/SectionTitle/SectionTitle";
import Checkbox from "@/ui/Checkbox/Checkbox";
/**
 * PropertyTypeSection
 * Gestion du type de bien (appartement / maison).
 */
export default function PropertyTypeSection() {
  const [types, setTypes] = useState({
    apartment: true,
    house: false,
  });

  return (
    <CardFrame>
      <SectionTitle>Type de bien</SectionTitle>

      <Checkbox
        id="apartment"
        label="Appartement"
        checked={types.apartment}
        onChange={(next) => setTypes((p) => ({ ...p, apartment: next }))}
      />

      <Checkbox
        id="house"
        label="Maison"
        checked={types.house}
        onChange={(next) => setTypes((p) => ({ ...p, house: next }))}
      />
    </CardFrame>
  );
}
