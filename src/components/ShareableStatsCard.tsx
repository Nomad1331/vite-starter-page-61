import { Button } from "@/components/ui/button";
import type { PlayerStats } from "@/lib/storage";
import { Download, Share2, Sparkles } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import html2canvas from "html2canvas";
import { useRef, useState } from "react";
import { StatsCardFrame } from "./StatsCardFrame";

interface ShareableStatsCardProps {
  stats: PlayerStats;
  frameId?: string;
}

export const ShareableStatsCard = ({ stats, frameId }: ShareableStatsCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const createAnimationOverlay = () => {
    if (!cardRef.current) return null;

    const overlay = document.createElement("div");
    overlay.style.position = "absolute";
    overlay.style.inset = "0";
    overlay.style.pointerEvents = "none";
    overlay.style.zIndex = "1000";
    overlay.style.overflow = "hidden";

    // Create sparkle particles
    for (let i = 0; i < 30; i++) {
      const sparkle = document.createElement("div");
      sparkle.style.position = "absolute";
      sparkle.style.width = "4px";
      sparkle.style.height = "4px";
      sparkle.style.background = `hsl(${Math.random() * 360}, 100%, 70%)`;
      sparkle.style.borderRadius = "50%";
      sparkle.style.boxShadow = `0 0 10px currentColor`;
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.animation = `sparkle ${0.5 + Math.random() * 0.5}s ease-out forwards`;
      overlay.appendChild(sparkle);
    }

    // Create glow wave
    const glowWave = document.createElement("div");
    glowWave.style.position = "absolute";
    glowWave.style.inset = "-50%";
    glowWave.style.background = "radial-gradient(circle, rgba(255,255,255,0.8), transparent 70%)";
    glowWave.style.animation = "wave 0.8s ease-out forwards";
    overlay.appendChild(glowWave);

    return overlay;
  };

  const triggerShareAnimation = async () => {
    if (!cardRef.current) return;

    setIsAnimating(true);
    const overlay = createAnimationOverlay();
    if (overlay) {
      cardRef.current.appendChild(overlay);
    }

    await new Promise(resolve => setTimeout(resolve, 1000));

    if (overlay && cardRef.current.contains(overlay)) {
      cardRef.current.removeChild(overlay);
    }
    setIsAnimating(false);
  };

  const captureCard = async (scale: number = 4) => {
    if (!cardRef.current) return null;

    // Temporarily hide any overlay animations before capture
    const overlays = cardRef.current.querySelectorAll('[style*="z-index: 1000"]');
    overlays.forEach(el => (el as HTMLElement).style.display = 'none');

    const canvas = await html2canvas(cardRef.current, {
      backgroundColor: "#000000",
      scale: scale, // 4K quality (4x scale)
      logging: false,
      useCORS: true,
      allowTaint: true,
      width: cardRef.current.offsetWidth,
      height: cardRef.current.offsetHeight,
    });

    overlays.forEach(el => (el as HTMLElement).style.display = '');

    return canvas;
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    
    try {
      toast({
        title: "✨ Creating 4K Image...",
        description: "This may take a moment for best quality",
      });

      await triggerShareAnimation();

      const canvas = await captureCard(4); // 4K scale
      if (!canvas) return;

      const link = document.createElement("a");
      link.download = `${stats.name}-stats-card-4k.png`;
      link.href = canvas.toDataURL("image/png", 1.0);
      link.click();

      toast({
        title: "✅ 4K Download Complete",
        description: "Your high-quality stats card has been saved!",
      });
    } catch (error) {
      console.error("Download error:", error);
      toast({
        title: "❌ Download Failed",
        description: "There was an error generating your stats card",
        variant: "destructive",
      });
    }
  };

  const handleShare = async () => {
    if (!cardRef.current) return;

    try {
      toast({
        title: "✨ Creating 4K Image...",
        description: "Preparing your shareable card",
      });

      await triggerShareAnimation();

      const canvas = await captureCard(4); // 4K scale
      if (!canvas) return;

      canvas.toBlob(async (blob) => {
        if (!blob) {
          toast({
            title: "❌ Share Failed",
            description: "Could not generate image",
            variant: "destructive",
          });
          return;
        }

        if (navigator.share && navigator.canShare?.({ files: [new File([blob], "stats.png", { type: "image/png" })] })) {
          const file = new File([blob], `${stats.name}-stats-4k.png`, { type: "image/png" });
          await navigator.share({
            files: [file],
            title: "My Hunter Stats",
            text: `Check out my Level ${stats.level} ${stats.rank} Hunter stats!`,
          });
        } else {
          // Fallback to download if share is not supported
          const link = document.createElement("a");
          link.download = `${stats.name}-stats-card-4k.png`;
          link.href = URL.createObjectURL(blob);
          link.click();
          
          toast({
            title: "✅ Downloaded",
            description: "Share not supported. 4K image downloaded instead.",
          });
        }
      }, "image/png", 1.0);
    } catch (error) {
      console.error("Share error:", error);
      toast({
        title: "❌ Share Failed",
        description: "There was an error sharing your stats card",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-center overflow-x-auto py-4">
        <div ref={cardRef}>
          <StatsCardFrame stats={stats} frameId={frameId} />
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 justify-center">
        <Button
          onClick={handleDownload}
          disabled={isAnimating}
          variant="outline"
          className="gap-2 border-primary/50 hover:bg-primary/10"
        >
          <Download className="w-4 h-4" />
          Download 4K Card
        </Button>
        <Button
          onClick={handleShare}
          disabled={isAnimating}
          className="gap-2 bg-gradient-to-r from-primary to-secondary"
        >
          <Sparkles className="w-4 h-4" />
          Share Stats
        </Button>
      </div>
    </div>
  );
};
