import { useState } from "react";
import CardFrame from "@/ui/CardFrame/CardFrame";
import SectionTitle from "@/ui/SectionTitle/SectionTitle";
import Radio from "@/ui/Radio/Radio";
/**
 * SaleTypeSection
 * Gestion du type de vente (neuf / ancien).
 */
export default function SaleTypeSection() {
  const [saleType, setSaleType] = useState("new");

  return (
    <CardFrame>
      <SectionTitle>Type de vente</SectionTitle>

      <Radio
        id="new"
        name="sale-type"
        label="Neuf"
        checked={saleType === "new"}
        onChange={() => setSaleType("new")}
      />

      <Radio
        id="old"
        name="sale-type"
        label="Ancien"
        checked={saleType === "old"}
        onChange={() => setSaleType("old")}
      />
    </CardFrame>
  );
}
