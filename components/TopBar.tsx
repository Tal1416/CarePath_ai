import Link from "next/link";
import Icon from "./Icon";

type TopBarProps = {
  avatar: string;
  avatarAlt: string;
  subtitle?: string;
  /** show a search button alongside notifications */
  showSearch?: boolean;
  sticky?: boolean;
};

/** Shared CarePath AI top app bar. */
export default function TopBar({ avatar, avatarAlt, subtitle, showSearch, sticky }: TopBarProps) {
  return (
    <header
      className={`${
        sticky ? "sticky" : "fixed"
      } top-0 left-0 w-full z-50 bg-surface shadow-sm shadow-primary/5 flex justify-between items-center px-margin-mobile md:px-margin-desktop py-sm`}
    >
      <Link href="/" className="flex items-center gap-md">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-fixed flex items-center justify-center border-2 border-primary/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full h-full object-cover" alt={avatarAlt} src={avatar} />
        </div>
        <div className="flex flex-col">
          <h1 className="font-headline-md text-headline-md font-bold text-primary">CarePath AI</h1>
          {subtitle && (
            <span className="font-label-md text-label-md text-on-surface-variant">{subtitle}</span>
          )}
        </div>
      </Link>
      <div className="flex items-center gap-md">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors text-primary active:scale-95 duration-150">
          <Icon name="notifications" />
        </button>
        {showSearch && (
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors text-primary active:scale-95 duration-150">
            <Icon name="search" />
          </button>
        )}
      </div>
    </header>
  );
}
