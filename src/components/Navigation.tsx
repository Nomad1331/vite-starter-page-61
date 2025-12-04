import { NavLink } from "./NavLink";
import { Swords, Target, Trophy, Zap } from "lucide-react";

export const Navigation = () => {
  const navItems = [
    { to: "/", label: "Awakening", icon: Zap },
    { to: "/quests", label: "Quests", icon: Target },
    { to: "/habits", label: "Habits", icon: Trophy },
    { to: "/gates", label: "Gates", icon: Swords },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold text-primary" style={{ textShadow: "0 0 10px hsl(var(--neon-cyan) / 0.8)" }}>
            SYSTEM
          </h1>
          <div className="flex gap-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground transition-all duration-300 hover:text-primary hover:bg-primary/10"
                activeClassName="text-primary bg-primary/20 shadow-[0_0_20px_hsl(var(--neon-cyan)/0.3)]"
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
