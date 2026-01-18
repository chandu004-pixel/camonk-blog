import axios from 'axios';
import { Blog, CreateBlogInput } from '../types/blog';

const API_URL = 'http://localhost:3001';

export const fetchBlogs = async (): Promise<Blog[]> => {
    const { data } = await axios.get(`${API_URL}/blogs`);
    return data;
};

export const fetchBlogById = async (id: string): Promise<Blog> => {
    const { data } = await axios.get(`${API_URL}/blogs/${id}`);
    return data;
};

export const createBlog = async (blog: CreateBlogInput): Promise<Blog> => {
    const { data } = await axios.post(`${API_URL}/blogs`, blog);
    return data;
};
