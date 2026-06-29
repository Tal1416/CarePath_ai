import Link from "next/link";
import Icon from "./Icon";

type NavKey = "home" | "pathway" | "team" | "profile";

const ITEMS: { key: NavKey; href: string; icon: string; label: string }[] = [
  { key: "home", href: "/", icon: "home", label: "Home" },
  { key: "pathway", href: "/pathway", icon: "route", label: "Pathway" },
  { key: "team", href: "/team", icon: "groups", label: "Team" },
  { key: "profile", href: "/profile", icon: "person", label: "Profile" },
];

export default function BottomNav({ active }: { active: NavKey }) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container-lowest shadow-[0_-4px_24px_0_rgba(29,89,193,0.06)] rounded-t-xl">
      {ITEMS.map((item) => {
        const isActive = item.key === active;
        return (
          <Link
            key={item.key}
            href={item.href}
            className={
              isActive
                ? "flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-full px-5 py-1 active:scale-90 transition-transform duration-200"
                : "flex flex-col items-center justify-center text-on-surface-variant p-2 hover:text-primary transition-colors active:scale-90 duration-200"
            }
          >
            <Icon name={item.icon} fill={isActive} />
            <span className="font-label-sm text-label-sm mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
