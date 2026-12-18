import { motion } from "framer-motion";
import { PadDesign, sizes } from "@/data/catalog";
import PadProductShot from "./PadProductShot";

interface Props {
  pad: PadDesign;
  /** position in the list, used to stagger the fade-in */
  index: number;
  onClick: () => void;
}

/** One pad in the shop grid: product shot + name + starting price. */
const PadCard = ({ pad, index, onClick }: Props) => (
  <motion.button
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: Math.min(index, 12) * 0.04, duration: 0.3 }}
    onClick={onClick}
    className="group rounded-xl overflow-hidden bg-card border border-border hover:border-primary transition-all duration-300"
    style={{ boxShadow: "0 0 0 rgba(0,0,0,0)" }}
    onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 15px hsl(187 100% 50% / 0.3)")}
    onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 rgba(0,0,0,0)")}
  >
    <div className="aspect-[16/10] overflow-hidden">
      <PadProductShot image={pad.image} alt={`משטח עכבר דגם ${pad.title} – PadZone`} />
    </div>
    <div className="p-3 text-center border-t border-border">
      <h4 className="text-card-foreground font-bold text-sm">{pad.title}</h4>
      <p className="text-primary text-xs font-bold mt-1">החל מ-₪{sizes[0].price}</p>
    </div>
  </motion.button>
);

export default PadCard;
