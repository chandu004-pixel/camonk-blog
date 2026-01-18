export interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
}

export interface Blog {
    _id: string;
    id?: string; // For backward compatibility if needed
    title: string;
    category: string[];
    description: string;
    date: string;
    coverImage: string;
    content: string;
    author?: User;
}

export type CreateBlogInput = Omit<Blog, "_id" | "id">;
