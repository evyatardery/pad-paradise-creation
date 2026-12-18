import { useState } from "react";
import { categories, padDesigns, PadDesign } from "@/data/catalog";
import PadCard from "./PadCard";
import PadModal from "./PadModal";

/**
 * All pads on the home page, under the hero. Filter buttons on top switch
 * between "all" and one category without leaving the page.
 */
const AllPadsSection = () => {
  const [filter, setFilter] = useState<string>("all");
  const [selectedPad, setSelectedPad] = useState<PadDesign | null>(null);

  const shown = filter === "all" ? padDesigns : padDesigns.filter((p) => p.category === filter);

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active
        ? "bg-primary text-primary-foreground border-primary"
        : "border-border text-muted-foreground hover:text-primary hover:border-primary"
    }`;

  return (
    <section id="pads" className="py-16 px-6 scroll-mt-14">
      <div className="max-w-7xl mx-auto mb-8">
        <h2 className="text-4xl font-bold text-primary neon-text">🎮 כל הפדים</h2>
        <p className="text-muted-foreground mt-2">{shown.length} עיצובים</p>
      </div>

      {/* Filter buttons (scroll sideways on a phone) */}
      <div className="max-w-7xl mx-auto mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
        <button onClick={() => setFilter("all")} className={chip(filter === "all")}>
          ✨ הכל
        </button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => setFilter(c.id)} className={chip(filter === c.id)}>
            {c.icon} {c.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {shown.map((pad, i) => (
          <PadCard key={`${filter}-${pad.id}`} pad={pad} index={i} onClick={() => setSelectedPad(pad)} />
        ))}
      </div>

      <PadModal pad={selectedPad} onClose={() => setSelectedPad(null)} />
    </section>
  );
};

export default AllPadsSection;
