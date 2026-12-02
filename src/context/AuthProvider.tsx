
import { createContext, useEffect, useState } from "react";
import type { IUser, SingleUserApiResponse } from "../types/User.types";
import Api from "../config/api";

interface AuthContextTypes {
    numbers: number;
    user: IUser | null;
    logout: () => Promise<void>;
    getUser: () => Promise<void>;
}

export const authContext = createContext<AuthContextTypes | undefined>(undefined);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const numbers = 10;
    const [user, setUser] = useState<IUser | null>(null);

    useEffect(() => {
        getUser();
    }, []);

    const getUser = async () => {
        try {
            const response = await Api.get<SingleUserApiResponse>(
                "/api/user/profile"
            );
            setUser(response.data.data);
        } catch (err) {
            console.log(err);
        }
    };

    const logout = async (): Promise<void> => {
        try {
            await Api.post("/api/user/logout");
            setUser(null);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <authContext.Provider value={{ numbers, user, logout,getUser }}>
            {children}
        </authContext.Provider>
    );
};

export default AuthProvider;
