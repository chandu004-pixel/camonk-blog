import { useState, useEffect } from "react";
import { BlogList } from "./components/BlogList";
import { BlogDetailView } from "./components/BlogDetailView";
import { CreateBlogModal } from "./components/CreateBlogModal";
import { useSearchParams } from "react-router-dom";

export default function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedId, setSelectedId] = useState<string>(searchParams.get("id") || "1");

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setSelectedId(id);
    }
  }, [searchParams]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ id });
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Left Panel */}
      <div className="w-[400px] border-r border-border flex flex-col bg-muted/30">
        <div className="p-6 border-b border-border space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-black text-xl">
              C
            </div>
            <h1 className="text-xl font-bold tracking-tight">CA Monk Blog</h1>
          </div>
          <CreateBlogModal />
        </div>
        <BlogList
          selectedId={selectedId}
          onSelect={handleSelect}
        />
      </div>

      {/* Right Panel */}
      <div className="flex-1 bg-background relative">
        <BlogDetailView id={selectedId} />
        {!selectedId && (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-background/80 backdrop-blur-sm">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-semibold">Welcome to CA Monk Blog</h2>
              <p>Select a blog post from the sidebar to start reading.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
