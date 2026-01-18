import axios from 'axios';

const API_URL = 'http://localhost:6500/api/auth';

export const login = async (credentials: any) => {
    const { data } = await axios.post(`${API_URL}/login`, credentials);
    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
};

export const register = async (userData: any) => {
    const { data } = await axios.post(`${API_URL}/register`, userData);
    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
};

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};

export const getMe = async () => {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
        const { data } = await axios.get(`${API_URL}/me`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return data.data;
    } catch (error) {
        logout();
        return null;
    }
};
