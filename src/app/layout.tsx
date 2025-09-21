"use client";

import './globals.css'; 
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Camera,
  Building2,
  Tag,
  Award,
  Trophy,
  ImageIcon,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigationItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Photographers", href: "/photographers", icon: Camera },
  { name: "Studios", href: "/studios", icon: Building2 },
  { name: "Coupons", href: "/coupons", icon: Tag },
  { name: "Expertises", href: "/expertises", icon: Award },
  { name: "Ranking", href: "/ranking", icon: Trophy },
  { name: "Shoots", href: "/shoots", icon: ImageIcon },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <html lang="en">
      <body className="bg-background text-foreground">
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
          {/* Header */}
          <header className="relative bg-gradient-to-r from-card via-card/95 to-primary/5 backdrop-blur-xl border-b border-primary/20 shadow-xl">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/10 pointer-events-none" />
            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">
                {/* Logo */}
                <div className="flex-shrink-0">
                  <Link href="/" className="flex items-center space-x-3 group">
                    <div className="p-2 bg-gradient-to-br from-primary to-primary-hover rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Camera className="h-6 w-6 text-white" />
                    </div>
                    <div className="hidden sm:block">
                      <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary-hover bg-clip-text text-transparent">
                        BookThatStudio
                      </h1>
                      <p className="text-xs text-muted-foreground -mt-1">
                        Photography Admin
                      </p>
                    </div>
                  </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-1 lg:space-x-2">
                  {navigationItems.map((item, index) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "group flex items-center rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300 relative overflow-hidden",
                          isActive
                            ? "bg-gradient-to-r from-primary to-primary-hover text-primary-foreground shadow-lg"
                            : "text-muted-foreground hover:text-foreground hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10 hover:scale-105"
                        )}
                        style={{ animationDelay: `${index * 75}ms` }}
                      >
                        <div
                          className={cn(
                            "p-1.5 rounded-lg mr-2 transition-all duration-300",
                            isActive
                              ? "bg-white/20"
                              : "group-hover:bg-primary/20 group-hover:scale-110"
                          )}
                        >
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span className="hidden lg:block font-medium">
                          {item.name}
                        </span>
                        {isActive && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full animate-pulse" />
                        )}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-300" />
                      </Link>
                    );
                  })}
                </nav>

                {/* Mobile menu button */}
                <div className="md:hidden">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="bg-card/90 backdrop-blur-sm shadow-lg border-primary/20 hover:bg-primary/10"
                  >
                    {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            {/* Mobile Navigation */}
            <div
              className={cn(
                "md:hidden absolute top-full left-0 right-0 bg-gradient-to-b from-card via-card/98 to-card/95 backdrop-blur-xl border-b border-primary/20 shadow-2xl transition-all duration-500 ease-out overflow-hidden",
                mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <nav className="px-4 py-4 space-y-2">
                {navigationItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "group flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 relative overflow-hidden w-full",
                        isActive
                          ? "bg-gradient-to-r from-primary to-primary-hover text-primary-foreground shadow-lg"
                          : "text-muted-foreground hover:text-foreground hover:bg-gradient-to-r hover:from-primary/10 hover:to-accent/10"
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div
                        className={cn(
                          "p-2 rounded-lg mr-3 transition-all duration-300",
                          isActive ? "bg-white/20" : "group-hover:bg-primary/20"
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                      </div>
                      <span className="font-medium">{item.name}</span>
                      {isActive && (
                        <div className="absolute right-4 w-2 h-2 bg-white rounded-full animate-pulse" />
                      )}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-300" />
                    </Link>
                  );
                })}
              </nav>
            </div>
          </header>

          {/* Mobile overlay */}
          {mobileMenuOpen && (
            <div
              className="fixed inset-0 z-20 bg-black/20 backdrop-blur-sm md:hidden transition-opacity duration-300"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}

          {/* Main content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <div className="animate-fade-in">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
