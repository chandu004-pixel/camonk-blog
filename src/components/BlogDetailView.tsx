import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/api/blogs";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

interface BlogDetailViewProps {
    id: string;
    onBack?: () => void;
}

export function BlogDetailView({ id, onBack }: BlogDetailViewProps) {
    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => fetchBlogById(id),
        enabled: !!id
    });

    if (isLoading) {
        return (
            <div className="p-4 md:p-8 space-y-6">
                <Skeleton className="h-[200px] md:h-[300px] w-full rounded-2xl" />
                <Skeleton className="h-10 w-3/4" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="h-full flex items-center justify-center p-8 text-muted-foreground text-center animate-in fade-in zoom-in duration-300">
                <div className="max-w-xs space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">Nothing selected</h3>
                    <p>Choose a post from the sidebar to explore interesting insights.</p>
                </div>
            </div>
        );
    }

    return (
        <ScrollArea className="h-screen">
            <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 md:py-12">
                {onBack && (
                    <Button
                        variant="ghost"
                        size="sm"
                        className="mb-4 -ml-2 md:hidden"
                        onClick={onBack}
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" /> Back to list
                    </Button>
                )}

                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-[250px] md:h-[400px] object-cover rounded-2xl shadow-xl mb-8 transition-all hover:scale-[1.01] duration-500"
                />

                <div className="flex flex-wrap gap-2 mb-4">
                    {blog.category.map(cat => (
                        <span key={cat} className="text-[10px] md:text-xs font-bold px-3 py-1 bg-primary/10 text-primary rounded-full uppercase tracking-widest">
                            {cat}
                        </span>
                    ))}
                </div>

                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4 leading-tight">
                    {blog.title}
                </h1>

                <p className="text-muted-foreground text-xs md:text-sm mb-8 border-b border-border pb-4">
                    Published on {new Date(blog.date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}
                </p>

                <div
                    className="prose prose-slate dark:prose-invert max-w-none text-foreground/90 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: blog.content }}
                />
            </div>
        </ScrollArea>
    );
}

