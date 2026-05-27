import { supabaseDataProvider } from "ra-supabase";
import { supabase } from "../config/supabase";
import { authProvider } from "./authProvider"; // Импорт нового провайдера
import { i18nProvider } from "./i18nProvider";

export const dataProvider = supabaseDataProvider({
  instanceUrl: import.meta.env.VITE_SUPABASE_URL,
  apiKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  supabaseClient: supabase,
});

export { authProvider, i18nProvider };
