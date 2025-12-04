import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { RewardCentre } from "@/components/RewardCentre";
import { XPBoostShop } from "@/components/XPBoostShop";
import { CardFrameShop } from "@/components/CardFrameShop";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Rewards = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-8 pt-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-primary mb-2 font-cinzel" style={{ textShadow: "0 0 10px hsl(var(--neon-cyan) / 0.8)" }}>
            REWARD CENTRE
          </h1>
          <p className="text-muted-foreground">Claim your rewards and purchase boosts</p>
        </div>
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="gap-2 border-primary/50 hover:bg-primary/10"
        >
          <Home className="w-4 h-4" />
          Back to Awakening
        </Button>
      </div>

      <Tabs defaultValue="rewards" className="w-full">
        <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-3 mb-6">
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
          <TabsTrigger value="frames">Card Frames</TabsTrigger>
          <TabsTrigger value="boosts">XP Boosts</TabsTrigger>
        </TabsList>

        <TabsContent value="rewards">
          <RewardCentre />
        </TabsContent>

        <TabsContent value="frames">
          <CardFrameShop />
        </TabsContent>

        <TabsContent value="boosts">
          <XPBoostShop />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Rewards;
