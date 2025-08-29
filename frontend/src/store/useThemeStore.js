import { create } from 'zustand';

 export const useThemeStore = create((set) => ({
    theme: localStorage.getItem("Streamify-theme") || "coffee",
    setTheme: (theme) => { 
        localStorage.setItem("streamify-theme", theme);
        set({ theme });

  },
}));