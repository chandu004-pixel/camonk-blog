import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "@/api/blogs";
import { BlogCard } from "./BlogCard";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Search, RefreshCcw, FileQuestion } from "lucide-react";
import type { Blog } from "@/types/blog";

interface BlogListProps {
    selectedId?: string | null;
    onSelect: (id: string) => void;
}

export function BlogList({ selectedId, onSelect }: BlogListProps) {
    const [search, setSearch] = useState("");

    const { data: blogs, isLoading, error, refetch } = useQuery({
        queryKey: ['blogs', search],
        queryFn: () => fetchBlogs(search)
    });

    const filteredBlogs = useMemo(() => {
        return blogs || [] as Blog[];
    }, [blogs]);

    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                <Skeleton className="h-10 w-full mb-6" />
                {[1, 2, 3, 4, 5].map(i => (
                    <Skeleton key={i} className="h-32 w-full rounded-xl" />
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center space-y-4">
                <div className="bg-destructive/10 p-4 rounded-full w-fit mx-auto">
                    <RefreshCcw className="w-8 h-8 text-destructive" />
                </div>
                <p className="text-sm font-medium text-destructive">Failed to load blogs.</p>
                <Button variant="outline" size="sm" onClick={() => refetch()}>
                    Retry Again
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <div className="px-6 py-2">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search blogs or categories..."
                        className="pl-9 bg-background/50"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <ScrollArea className="flex-1 px-4 mt-2">
                <div className="py-4 space-y-2">
                    {filteredBlogs.length > 0 ? (
                        filteredBlogs.map((blog: Blog) => (
                            <BlogCard
                                key={blog._id}
                                blog={blog}
                                isSelected={blog._id === selectedId}
                                onClick={() => onSelect(blog._id)}
                            />
                        ))
                    ) : (
                        <div className="py-12 text-center space-y-3">
                            <FileQuestion className="w-10 h-10 text-muted-foreground/30 mx-auto" />
                            <p className="text-muted-foreground text-sm">No blogs found matching "{search}"</p>
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>
    );
}
