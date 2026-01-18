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
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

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
        // Basic validation for content
        if (!formData.content || formData.content === "<p><br></p>") {
            toast({ title: "Error", description: "Content cannot be empty", variant: "destructive" });
            return;
        }
        mutation.mutate(formData);
    };

    const modules = {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            ['link', 'clean']
        ],
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-full flex gap-2">
                    <Plus className="w-4 h-4" /> Create New Blog
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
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
                        <Label>Full Content</Label>
                        <div className="h-[250px] mb-12">
                            <ReactQuill
                                theme="snow"
                                value={formData.content}
                                onChange={content => setFormData(prev => ({ ...prev, content }))}
                                modules={modules}
                                className="h-full"
                            />
                        </div>
                    </div>
                    <div className="pt-8">
                        <Button type="submit" className="w-full" disabled={mutation.isPending}>
                            {mutation.isPending ? "Creating..." : "Post Blog"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
