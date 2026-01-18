import { useState, useEffect } from "react";
import { BlogList } from "./components/BlogList";
import { BlogDetailView } from "./components/BlogDetailView";
import { CreateBlogModal } from "./components/CreateBlogModal";
import { AuthModal } from "./components/AuthModal";
import { ThemeToggle } from "./components/ThemeToggle";
import { useSearchParams } from "react-router-dom";
import { cn } from "@/lib/utils";
import { logout } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { LogOut, User as UserIcon } from "lucide-react";

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string | null>(searchParams.get("id"));
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleAuthSuccess = () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  useEffect(() => {
    const id = searchParams.get("id");
    setSelectedId(id);
  }, [searchParams]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ id });
  };

  const handleBack = () => {
    setSelectedId(null);
    setSearchParams({});
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Sidebar/List Panel */}
      <div
        className={cn(
          "w-full md:w-[350px] lg:w-[400px] border-r border-border flex flex-col glass backdrop-blur-3xl transition-all duration-300 shrink-0",
          selectedId && "hidden md:flex"
        )}
      >
        <div className="p-6 border-b border-border space-y-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-black text-xl shadow-lg shadow-primary/20">
                C
              </div>
              <h1 className="text-xl font-bold tracking-tight">CA Monk</h1>
            </div>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              {user && (
                <Button variant="ghost" size="icon" onClick={handleLogout} title="Logout">
                  <LogOut className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>

          {user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-primary/5 rounded-lg border border-primary/10">
                <UserIcon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium truncate">Hello, {user.name}</span>
              </div>
              <CreateBlogModal />
            </div>
          ) : (
            <AuthModal onSuccess={handleAuthSuccess} />
          )}
        </div>
        <BlogList
          selectedId={selectedId || undefined}
          onSelect={handleSelect}
        />
      </div>

      {/* Main/Detail Panel */}
      <div
        className={cn(
          "flex-1 bg-background relative transition-all duration-300",
          !selectedId && "hidden md:block"
        )}
      >
        {selectedId ? (
          <BlogDetailView id={selectedId} onBack={handleBack} />
        ) : (
          <div className="hidden md:flex absolute inset-0 items-center justify-center text-muted-foreground bg-background/80 backdrop-blur-sm animate-in fade-in duration-500">
            <div className="text-center space-y-4 max-w-sm px-6">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Ready to read?</h2>
              <p className="text-muted-foreground leading-relaxed">
                Select a thought-provoking article from the library to explore the future of finance and accounting.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

