import { create } from 'zustand';

const useAuthStore = create((set) => ({
    user: null,
    token: null,
    login: (userData, token) => {
        set({ user: userData, token });
        localStorage.setItem('auth-storage', JSON.stringify({ user: userData, token }));
    },
    logout: () => {
        set({ user: null, token: null });
        localStorage.removeItem('auth-storage');
    },
    updateUser: (userData) => set({ user: userData }),
    // Initialize from localStorage
    init: () => {
        const stored = localStorage.getItem('auth-storage');
        if (stored) {
            const { user, token } = JSON.parse(stored);
            set({ user, token });
        }
    },
}));

// Initialize on load
if (typeof window !== 'undefined') {
    useAuthStore.getState().init();
}

export default useAuthStore;
