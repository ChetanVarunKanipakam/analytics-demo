import { ThemeToggle } from "./theme-toggle";

const Header = ({ title }: { title: string }) => {
  return (
    <header className="flex items-center justify-between p-4 border-b">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <ThemeToggle />
    </header>
  );
};

export default Header;