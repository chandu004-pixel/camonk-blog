import { useQuery } from "@tanstack/react-query";
import { fetchBlogById } from "@/api/blogs";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

interface BlogDetailViewProps {
    id: string;
}

export function BlogDetailView({ id }: BlogDetailViewProps) {
    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => fetchBlogById(id),
        enabled: !!id
    });

    if (isLoading) {
        return (
            <div className="p-8 space-y-6">
                <Skeleton className="h-[300px] w-full rounded-2xl" />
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
        return <div className="p-8 text-muted-foreground text-center">Select a blog to read its content.</div>;
    }

    return (
        <ScrollArea className="h-screen py-8">
            <div className="max-w-3xl mx-auto px-8">
                <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="w-full h-[400px] object-cover rounded-2xl shadow-xl mb-8"
                />
                <div className="flex gap-2 mb-4">
                    {blog.category.map(cat => (
                        <span key={cat} className="text-xs font-bold px-3 py-1 bg-primary/10 text-primary rounded-full uppercase tracking-widest">
                            {cat}
                        </span>
                    ))}
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight mb-4">{blog.title}</h1>
                <p className="text-muted-foreground text-sm mb-8">
                    Published on {new Date(blog.date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}
                </p>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                    {blog.content.split('\n\n').map((paragraph, i) => (
                        <p key={i} className="mb-4 text-lg leading-relaxed text-foreground/90">
                            {paragraph}
                        </p>
                    ))}
                </div>
            </div>
        </ScrollArea>
    );
}
