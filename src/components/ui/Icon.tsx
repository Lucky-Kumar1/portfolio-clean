import {
  Atom, Bot, Braces, Container, Cpu, Database, FileCode, GitBranch, Globe,
  Network, Palette, Route, Server, Sparkles, SquareTerminal, Code, Wind, Dot,
  type LucideIcon,
} from "lucide-react";

/** Icon keys usable in src/data/skills.ts. Add more here as needed. */
const registry: Record<string, LucideIcon> = {
  atom: Atom, bot: Bot, braces: Braces, container: Container, cpu: Cpu,
  database: Database, "file-code": FileCode, git: GitBranch, globe: Globe,
  network: Network, palette: Palette, route: Route, server: Server,
  sparkles: Sparkles, terminal: SquareTerminal, code: Code, wind: Wind,
};

export default function Icon({ name, size = 14 }: { name?: string; size?: number }) {
  const Cmp = (name && registry[name]) || Dot;
  return <Cmp size={size} aria-hidden="true" strokeWidth={1.6} />;
}
