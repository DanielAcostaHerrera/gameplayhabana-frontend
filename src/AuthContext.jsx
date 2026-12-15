import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLogged, setIsLogged] = useState(
    () => sessionStorage.getItem("auth") === "1",
  );

  function login(user, pass) {
    if (user === "gameplayhabana" && pass === "Kenny2018*") {
      setIsLogged(true);
      sessionStorage.setItem("auth", "1");
      return true;
    }
    return false;
  }

  function logout() {
    setIsLogged(false);
    sessionStorage.removeItem("auth");
  }

  return (
    <AuthContext.Provider value={{ isLogged, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
