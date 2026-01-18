import { useQuery } from "@tanstack/react-query";
import { fetchBlogs } from "@/api/blogs";
import { BlogCard } from "./BlogCard";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BlogListProps {
    selectedId?: string;
    onSelect: (id: string) => void;
}

export function BlogList({ selectedId, onSelect }: BlogListProps) {
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: fetchBlogs
    });

    if (isLoading) {
        return (
            <div className="space-y-4 p-4">
                {[1, 2, 3, 4, 5].map(i => (
                    <Skeleton key={i} className="h-32 w-full rounded-xl" />
                ))}
            </div>
        );
    }

    if (error) {
        return <div className="p-4 text-destructive">Failed to load blogs.</div>;
    }

    return (
        <ScrollArea className="h-[calc(100vh-100px)] px-4">
            <div className="py-4">
                {blogs?.map(blog => (
                    <BlogCard
                        key={blog.id}
                        blog={blog}
                        isSelected={blog.id === selectedId}
                        onClick={() => onSelect(blog.id)}
                    />
                ))}
            </div>
        </ScrollArea>
    );
}
