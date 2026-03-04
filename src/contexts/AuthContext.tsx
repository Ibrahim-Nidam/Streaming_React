import { createContext, useState, type ReactNode } from "react";
import type { User } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface AuthContextType {
    user: User | null;
    error: string | null;
    login: (email: string, password: string) => boolean;
    logout: () => void;
    signup: (user: User) => boolean;
    clearError: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useLocalStorage<User | null>('user', null);
    const [registeredUsers, setRegisteredUsers] = useLocalStorage<User[]>('registered_users', []);
    const [error, setError] = useState<string | null>(null);

    const login = (email: string, password: string) => {
        const foundUser = registeredUsers.find(u => u.email === email && u.password === password);
        if (foundUser) {
            setUser(foundUser);
            setError(null);
            return true;
        }
        setError('Invalid email or password');
        return false;
    };

    const logout = () => {
        setUser(null);
        setError(null);
    };

    const signup = (newUser: User) => {
        if (registeredUsers.some(u => u.email === newUser.email)) {
            setError('User with this email already exists');
            return false;
        }
        const updatedUsers = [...registeredUsers, newUser];
        setRegisteredUsers(updatedUsers);
        setUser(newUser);
        setError(null);
        return true;
    };

    const clearError = () => setError(null);

    return (
        <AuthContext.Provider value={{ user, error, login, logout, signup, clearError }} >
            {children}
        </AuthContext.Provider>
    );
}