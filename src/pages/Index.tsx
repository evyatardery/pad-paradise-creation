import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import AllPadsSection from "@/components/AllPadsSection";
import CustomDesignTool from "@/components/CustomDesignTool";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";

type Section = "hero" | "custom";

const Index = () => {
  const [section, setSection] = useState<Section>("hero");

  // "shop" = go to the home page and scroll down to the pads
  const navigate = (target: "hero" | "shop" | "custom") => {
    if (target === "shop") {
      setSection("hero");
      // wait one frame so the home page is on screen before scrolling
      requestAnimationFrame(() => document.getElementById("pads")?.scrollIntoView({ behavior: "smooth" }));
      return;
    }
    setSection(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <button onClick={() => navigate("hero")} className="text-primary font-black text-2xl neon-text">
            PADZONE
          </button>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("shop")}
              className="font-semibold transition-colors text-muted-foreground hover:text-primary"
            >
              🎮 חנות
            </button>
            <button
              onClick={() => navigate("custom")}
              className={`font-semibold transition-colors ${section === "custom" ? "text-primary neon-text" : "text-muted-foreground hover:text-primary"}`}
            >
              🎨 עיצוב אישי
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-14">
        {section === "hero" && (
          <>
            <HeroSection onNavigate={navigate} />
            <AllPadsSection />
          </>
        )}
        {section === "custom" && <CustomDesignTool />}
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
