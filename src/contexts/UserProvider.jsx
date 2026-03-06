import { useContext, useState, useEffect } from "react";
import { UserContext } from "./UserContext";

export function UserProvider({ children }) {

  const initialUser = {
    isLoggedIn: false,
    name: "",
    email: "",
    role: "",
    token: ""
  };

  const API_URL = import.meta.env.VITE_API_URL;

  const [user, setUser] = useState(initialUser);

  // restore session if saved
  useEffect(() => {
    const saved = localStorage.getItem("session");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const login = async (email, password) => {

    try {

      const result = await fetch(`${API_URL}/api/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await result.json();

      if (result.status === 200) {

        const newUser = {
          isLoggedIn: true,
          name: data.name,
          email: data.email,
          role: data.role,
          token: data.token
        };

        setUser(newUser);

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("session", JSON.stringify(newUser));

        return true;

      } else {

        alert(data.message);
        return false;

      }

    } catch (err) {

      console.error(err);
      alert("Login failed");
      return false;

    }

  };

  const logout = () => {

    const newUser = initialUser;

    setUser(newUser);

    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("session");

  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );

}

export function useUser() {
  return useContext(UserContext);
}