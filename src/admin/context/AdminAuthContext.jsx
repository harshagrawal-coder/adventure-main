import { createContext, useCallback, useContext, useMemo, useState } from "react";

const ADMIN_STORAGE_KEY = "prime-holiday-admin-auth";
const ADMIN_EMAIL = "admin@primeholiday.in";
const ADMIN_PASSWORD = "admin123";

const AdminAuthContext = createContext(null);

const readStoredAdmin = () => {
  try {
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    localStorage.removeItem(ADMIN_STORAGE_KEY);
    return null;
  }
};

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(readStoredAdmin);

  const login = useCallback(({ email, password }) => {
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return {
        success: false,
        message: "Invalid admin credentials. Try admin@primeholiday.in / admin123",
      };
    }

    const nextAdmin = {
      name: "Prime Holiday Admin",
      email: ADMIN_EMAIL,
    };

    setAdmin(nextAdmin);
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(nextAdmin));

    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setAdmin(null);
    localStorage.removeItem(ADMIN_STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      login,
      logout,
    }),
    [admin, login, logout]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  }

  return context;
};
