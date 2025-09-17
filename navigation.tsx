import { Link, useLocation } from "wouter";
import { Crown } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" data-testid="link-home">
            <h1 className="text-2xl font-serif font-bold golden-text cursor-pointer flex items-center">
              <Crown className="mr-2" />
              Сърцето на Тракия
            </h1>
          </Link>
          <div className="flex space-x-6">
            <Link 
              href="/" 
              className={`transition-colors ${
                location === "/" ? "text-accent" : "text-muted-foreground hover:text-accent"
              }`}
              data-testid="nav-home"
            >
              Начало
            </Link>
            <Link 
              href="/characters" 
              className={`transition-colors ${
                location === "/characters" ? "text-accent" : "text-muted-foreground hover:text-accent"
              }`}
              data-testid="nav-characters"
            >
              Герои
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                location === "/about" ? "text-accent" : "text-muted-foreground hover:text-accent"
              }`}
              data-testid="nav-about"
            >
              За Играта
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}


