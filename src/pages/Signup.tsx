import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({ username: '', email: '', password: '' });

    const { signup, error, clearError } = useAuth();
    const navigate = useNavigate();

    const validate = () => {
        let valid = true;
        const newErrors = { username: '', email: '', password: '' };

        if (username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
            valid = false;
        }
        if (!email.match(/^\S+@\S+\.\S+$/)) {
            newErrors.email = 'Invalid email format';
            valid = false;
        }
        if (password.length < 6) {
            newErrors.password = 'Password must be 6+ characters';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearError();
        if (validate()) {
            const success = signup({
                id: crypto.randomUUID(),
                username,
                email,
                password
            });
            if (success) {
                navigate('/');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-700">
                <h2 className="text-3xl font-bold mb-6 text-center text-red-600">Create Account</h2>
                {error && <p className="bg-red-500/10 border border-red-500 text-red-500 p-2 rounded mb-4 text-sm">{error}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-gray-700 rounded p-3 focus:ring-2 focus:ring-red-600 outline-none transition"
                            placeholder="Your Name"
                        />
                        {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
                    </div>

                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-700 rounded p-3 focus:ring-2 focus:ring-red-600 outline-none transition"
                            placeholder="email@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-gray-400 text-sm mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-700 rounded p-3 focus:ring-2 focus:ring-red-600 outline-none transition"
                            placeholder="••••••••"
                        />
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded mt-4 transition transform active:scale-95"
                    >
                        Sign Up
                    </button>
                </form>

                <p className="mt-6 text-center text-gray-400 text-sm">
                    Already have an account? <Link to="/login" className="text-red-500 hover:underline">Log In</Link>
                </p>
            </div>
        </div>
    );
}