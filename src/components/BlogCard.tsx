import { Blog } from "@/types/blog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface BlogCardProps {
    blog: Blog;
    isSelected?: boolean;
    onClick?: () => void;
}

export function BlogCard({ blog, isSelected, onClick }: BlogCardProps) {
    return (
        <Card
            className={cn(
                "cursor-pointer transition-all hover:bg-accent/50 mb-4",
                isSelected && "border-primary bg-accent"
            )}
            onClick={onClick}
        >
            <CardHeader className="p-4">
                <div className="flex gap-2 mb-2">
                    {blog.category.map(cat => (
                        <span key={cat} className="text-[10px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded-full uppercase tracking-wider">
                            {cat}
                        </span>
                    ))}
                </div>
                <CardTitle className="text-lg leading-tight">{blog.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {blog.description}
                </p>
                <p className="text-[10px] text-muted-foreground mt-2">
                    {new Date(blog.date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}
                </p>
            </CardContent>
        </Card>
    );
}
