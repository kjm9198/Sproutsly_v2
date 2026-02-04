import {
  LayoutDashboard,
  Target,
  Gamepad2,
  Terminal,
  Keyboard,
  Settings,
  ShieldAlert,
} from "lucide-react";

export type IconType = React.ComponentType<{ size?: number; className?: string }>;

export interface NavItem {
  id: string;
  labelKey: string;
  href: string;
  icon: IconType;
  sm?: boolean;
  adminOnly?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: "commandCenter",
    labelKey: "commandCenter",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "missionHub",
    labelKey: "missionHub",
    href: "/missions",
    icon: Target,
  },
  {
    id: "gameHub",
    labelKey: "gameHub",
    href: "/game-hub",
    icon: Gamepad2,
  },
  {
    id: "playground",
    labelKey: "playground",
    href: "/playground",
    icon: Terminal,
    sm: true,
  },
  {
    id: "typewriter",
    labelKey: "typewriter",
    href: "/typewriter",
    icon: Keyboard,
    sm: true,
  },
];

export const ADMIN_ITEMS: NavItem[] = [
  {
    id: "settings",
    labelKey: "settings",
    href: "/settings",
    icon: Settings,
    sm: true,
  },
  {
    id: "admin",
    labelKey: "adminConsole",
    href: "/admin",
    icon: ShieldAlert,
    sm: true,
    adminOnly: true,
  },
];
