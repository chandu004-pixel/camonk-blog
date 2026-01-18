import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "@/api/blogs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { CreateBlogInput } from "@/types/blog";

export function CreateBlogModal() {
    const [open, setOpen] = useState(false);
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const [formData, setFormData] = useState<CreateBlogInput>({
        title: "",
        description: "",
        content: "",
        category: [],
        coverImage: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg", // Default image
        date: new Date().toISOString()
    });

    const mutation = useMutation({
        mutationFn: createBlog,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['blogs'] });
            setOpen(false);
            toast({
                title: "Success",
                description: "Blog post created successfully!"
            });
            setFormData({
                title: "",
                description: "",
                content: "",
                category: [],
                coverImage: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
                date: new Date().toISOString()
            });
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        mutation.mutate(formData);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-full flex gap-2">
                    <Plus className="w-4 h-4" /> Create New Blog
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                    <DialogTitle>Create New Blog Post</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                            id="title"
                            required
                            value={formData.title}
                            onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="category">Categories (comma separated)</Label>
                        <Input
                            id="category"
                            placeholder="FINANCE, TECH"
                            value={formData.category.join(", ")}
                            onChange={e => setFormData(prev => ({ ...prev, category: e.target.value.split(",").map(s => s.trim().toUpperCase()).filter(s => s !== "") }))}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Short Description</Label>
                        <Textarea
                            id="description"
                            required
                            value={formData.description}
                            onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="content">Full Content</Label>
                        <Textarea
                            id="content"
                            required
                            className="min-h-[150px]"
                            value={formData.content}
                            onChange={e => setFormData(prev => ({ ...prev, content: e.target.value }))}
                        />
                    </div>
                    <div className="pt-4">
                        <Button type="submit" className="w-full" disabled={mutation.isPending}>
                            {mutation.isPending ? "Creating..." : "Post Blog"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
