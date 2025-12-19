import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import api from '../utils/api';

const Register = () => {
    const navigate = useNavigate();

    const handleRegister = async (formData) => {
        try {
            const response = await api.post('/auth/register', formData);
            localStorage.setItem('token', response.data.token);
            navigate('/dashboard');
        } catch (error) {
            alert(error.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div>
            <AuthForm type="register" onSubmit={handleRegister} />
        </div>
    );
};

export default Register;
