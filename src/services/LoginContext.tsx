import {createContext, type ReactNode, useContext, useEffect, useState} from "react";
import type {UserReadDto} from "../dtos/UserReadDto.ts";
import {Container} from "inversify";
import {useContainer} from "./ServiceContext.tsx";
import {UserService} from "./UserService.ts";

interface LoginProps {
    user?: UserReadDto;
    setUser: (user: UserReadDto) => void;
    isLoading: boolean;
}

const LoginContext = createContext({});

export const LoginProvider= ({ children}: {children: ReactNode }) => {

    const services: Container = useContainer();
    const userservice: UserService = services.get(UserService);
    const [user,setUser] = useState<UserReadDto | null>(null);
    const [isLoading, setIsloading] = useState(true);

    async function Load()
    {
        try
        {
            setUser(await userservice.getUserFromCookie());
        }
        catch(err)
        {
            setUser(null);
        }
        setIsloading(false);
        console.log(user);
    }

    useEffect(() => {
        Load();
        console.log(user);
    }, []);


    return (
        <LoginContext.Provider value={{user,setUser,isLoading}}>
            {children}
        </LoginContext.Provider>
    )
}

export function useLogin():LoginProps {
    return useContext(LoginContext) as LoginProps
}