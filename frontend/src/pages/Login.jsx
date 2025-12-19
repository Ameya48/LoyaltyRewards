import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../utils/api';

const Login = () => {
    const navigate = useNavigate();

    const handleLogin = async (formData) => {
        try {
            const response = await api.post('/auth/login', formData);
            localStorage.setItem('token', response.data.token);

            // Check user role and redirect accordingly
            const userRole = response.data.result?.role || 'user';
            if (userRole === 'merchant') {
                navigate('/merchant');
            } else if (userRole === 'admin') {
                navigate('/admin');
            } else {
                navigate('/dashboard');
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div>
            <AuthForm type="login" onSubmit={handleLogin} />
        </div>
    );
};

export default Login;
