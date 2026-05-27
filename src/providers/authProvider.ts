import type { AuthProvider } from "react-admin";
import { supabase } from "../config/supabase";

export const authProvider: AuthProvider = {
  login: async ({ username, password }) => {
    // React-Admin по умолчанию отправляет поле email в свойстве username
    const { error } = await supabase.auth.signInWithPassword({
      email: username,
      password,
    });

    if (error) {
      throw new Error(error.message); // Передача ошибки в UI React-Admin
    }
  },
  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw new Error(error.message);
    }
  },
  checkError: async (error) => {
    const status = error.status;
    if (status === 401 || status === 403) {
      await supabase.auth.signOut();
      throw new Error("Сессия истекла");
    }
  },
  checkAuth: async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      throw new Error("Необходима авторизация");
    }
  },
  getPermissions: async () => {
    // Заглушка для однопользовательской ролевой модели
    return "admin";
  },
  getIdentity: async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      throw new Error("Пользователь не найден");
    }
    return {
      id: user.id,
      fullName: user.email,
    };
  },
};
