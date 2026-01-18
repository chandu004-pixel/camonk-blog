import axios from 'axios';
import type { Blog, CreateBlogInput } from '../types/blog';

const API_URL = 'http://localhost:6500/api';

const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const fetchBlogs = async (search?: string, tag?: string): Promise<Blog[]> => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (tag) params.append('tag', tag);

    const { data } = await axios.get(`${API_URL}/posts?${params.toString()}`);
    // Backend returns { success: true, data: [...] }
    return data.data;
};

export const fetchBlogById = async (id: string): Promise<Blog> => {
    const { data } = await axios.get(`${API_URL}/posts/${id}`);
    return data.data;
};

export const createBlog = async (blog: CreateBlogInput): Promise<Blog> => {
    const { data } = await axios.post(`${API_URL}/posts`, blog, {
        headers: getAuthHeader()
    });
    return data.data;
};

export const updateBlog = async (id: string, blog: Partial<CreateBlogInput>): Promise<Blog> => {
    const { data } = await axios.put(`${API_URL}/posts/${id}`, blog, {
        headers: getAuthHeader()
    });
    return data.data;
};

export const deleteBlog = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/posts/${id}`, {
        headers: getAuthHeader()
    });
};
