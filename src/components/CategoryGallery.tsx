import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { getDesignsByCategory, categories, PadDesign } from "@/data/catalog";
import PadModal from "./PadModal";
import PadCard from "./PadCard";

interface Props {
  categoryId: string;
  onBack: () => void;
}

const CategoryGallery = ({ categoryId, onBack }: Props) => {
  const [selectedPad, setSelectedPad] = useState<PadDesign | null>(null);
  const designs = getDesignsByCategory(categoryId);
  const category = categories.find((c) => c.id === categoryId);

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto mb-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
        >
          <ArrowRight size={20} />
          <span className="font-semibold">חזרה לקטגוריות</span>
        </button>
        <h2 className="text-4xl font-bold text-primary neon-text">
          {category?.icon} {category?.title}
        </h2>
        <p className="text-muted-foreground mt-2">{designs.length} עיצובים</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {designs.map((pad, i) => (
          <PadCard key={pad.id} pad={pad} index={i} onClick={() => setSelectedPad(pad)} />
        ))}
      </div>

      <PadModal pad={selectedPad} onClose={() => setSelectedPad(null)} />
    </section>
  );
};

export default CategoryGallery;
