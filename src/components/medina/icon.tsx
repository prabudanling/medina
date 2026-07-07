"use client";

import {
  Compass, Target, Scale, Package, Settings, Banknote, Users, Megaphone,
  Database, Globe, Coins, HeartHandshake, Rocket, Shield, Cpu, Radio,
  GraduationCap, HeartPulse, Building2, Gavel,
  TrendingUp, BarChart3, User, Building, Home, FileText, Trophy, Brain,
  Store, Crown, Handshake, Eye, Lightbulb, ShieldCheck, Leaf,
  Layers, Smartphone, Fingerprint, Cloud, Network,
  UsersRound, UserCog, Monitor, AlertTriangle, Landmark, ClipboardList,
  LineChart, RefreshCw, Infinity as InfinityIcon, Scissors, Smile,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  compass: Compass, target: Target, scale: Scale, package: Package, settings: Settings,
  banknote: Banknote, users: Users, megaphone: Megaphone, database: Database, globe: Globe,
  coins: Coins, "heart-handshake": HeartHandshake, rocket: Rocket, shield: Shield, cpu: Cpu,
  broadcast: Radio, "graduation-cap": GraduationCap, "heart-pulse": HeartPulse,
  "building-2": Building2, gavel: Gavel, "trending-up": TrendingUp, "chart-bar": BarChart3,
  user: User, building: Building, home: Home, document: FileText, trophy: Trophy, brain: Brain,
  store: Store, crown: Crown, handshake: Handshake, eye: Eye, lightbulb: Lightbulb,
  "shield-check": ShieldCheck, leaf: Leaf, heart: Leaf, layers: Layers, smartphone: Smartphone,
  fingerprint: Fingerprint, cloud: Cloud, network: Network, "users-round": UsersRound,
  "user-tie": UserCog, monitor: Monitor, "alert-triangle": AlertTriangle, landmark: Landmark,
  "clipboard-list": ClipboardList, "chart-line": LineChart, "refresh-cw": RefreshCw,
  infinity: InfinityIcon, scissors: Scissors, smile: Smile,
};

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth = 1.75 }: IconProps) {
  const LucideComp = ICON_MAP[name] ?? Target;
  return <LucideComp className={className} strokeWidth={strokeWidth} />;
}
