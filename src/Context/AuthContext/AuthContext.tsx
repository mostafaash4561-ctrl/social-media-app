import { jwtDecode } from "jwt-decode";

import {
  createContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";

type AuthContextType = {
  userLogin: string | null;
  setuserLogin: Dispatch<SetStateAction<string | null>>;
  userId: string;
};

type TokenPayload = {
  user?: string;
  exp?: number;
};

function isTokenValid(token: string): boolean {
  try {
    const decoded = jwtDecode<TokenPayload>(token);

    if (!decoded.exp) return false;

    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

function getInitialToken(): string | null {
  const token = localStorage.getItem("userToken");

  if (!token) return null;

  if (!isTokenValid(token)) {
    localStorage.removeItem("userToken");
    return null;
  }

  return token;
}

export const AuthContext = createContext<AuthContextType>({
  userLogin: null,
  setuserLogin: () => {},
  userId: "",
});

export default function AuthContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userLogin, setuserLogin] = useState<string | null>(getInitialToken);

  useEffect(() => {
    if (!userLogin) return;

    try {
      const decoded = jwtDecode<TokenPayload>(userLogin);

      if (!decoded.exp) {
        localStorage.removeItem("userToken");
        setuserLogin(null);
        return;
      }

      const expirationTime = decoded.exp * 1000;
      const remainingTime = expirationTime - Date.now();

      if (remainingTime <= 0) {
        localStorage.removeItem("userToken");
        setuserLogin(null);
        return;
      }

      const timeoutId = setTimeout(() => {
        localStorage.removeItem("userToken");
        setuserLogin(null);
      }, remainingTime);

      return () => clearTimeout(timeoutId);
    } catch {
      localStorage.removeItem("userToken");
      setuserLogin(null);
    }
  }, [userLogin]);

  const userId = useMemo(() => {
    if (!userLogin || !isTokenValid(userLogin)) return "";

    try {
      return jwtDecode<TokenPayload>(userLogin).user ?? "";
    } catch {
      return "";
    }
  }, [userLogin]);

  return (
    <AuthContext.Provider value={{ userLogin, setuserLogin, userId }}>
      {children}
    </AuthContext.Provider>
  );
}
