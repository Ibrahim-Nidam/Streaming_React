import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '' });
    const { login, error, clearError } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        let valid = true;
        setErrors({ email: '', password: '' });
        if (!email.match(/^\S+@\S+\.\S+$/)) {
            setErrors(e => ({ ...e, email: 'invalid email' }));
            valid = false;
        }

        if (password.length < 6) {
            setErrors(e => ({ ...e, password: 'password too short 6 min' }));
            valid = false;
        }

        return valid;
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearError();
        if (validate()) {
            if (login(email, password)) {
                navigate('/');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
            <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">Login</h2>
                {error && <p className="bg-red-500/10 border border-red-500 text-red-500 p-2 rounded mb-4 text-sm">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-400 mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-700 text-white rounded p-2 focus:outline-none focus:ring-2 focus:ring-red-600"
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700 transition"
                    >
                        Sign In
                    </button>
                </form>
                <p className="mt-6 text-center text-gray-400 text-sm">
                    New here? <Link to="/signup" className="text-red-500 hover:underline">Create an account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;