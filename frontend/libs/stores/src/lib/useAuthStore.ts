import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'sonner';
import type { AuthState } from '@frontend/shared-types';
import { authService } from '@frontend/services';

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      user: null,
      loading: false,

      setAccessToken: (accessToken) => {
        set({ accessToken });
      },

      setUser: (user) => {
        set({ user });
      },

      clearState: () => {
        set({ accessToken: null, user: null, loading: false });
        localStorage.clear();
        sessionStorage.clear();
      },

      signUp: async (username, password, lastName, firstName) => {
        try {
          set({ loading: true });

          await authService.signUp(
            username,
            password,
            lastName,
            firstName,
          );

          toast.success(
            "Đăng ký thành công! Bạn sẽ được chuyển sang trang đăng nhập",
          );
        } catch (error) {
          console.error(error);
          toast.error("Đăng ký không thành công");
        } finally {
          set({ loading: false });
        }
      },

      signIn: async (username, password) => {
        try {
          get().clearState();
          set({ loading: true });

          const { accessToken } = await authService.signIn(username, password);

          get().setAccessToken(accessToken);

          await get().fetchMe();

          toast.success(
            "Đăng nhập thành công! Bạn sẽ được chuyển sang trang chính",
          );
        } catch (error) {
          console.error(error);
          toast.error("Đăng nhập không thành công");
        } finally {
          set({ loading: false });
        }
      },

      signOut: async () => {
        try {
          set({ loading: true });
          get().clearState();
          await authService.signOut();
          toast.success(
            "Đăng xuất thành công! Bạn sẽ được chuyển sang trang đăng nhập",
          );
        } catch (error) {
          console.error(error);
          toast.error("Đăng xuất không thành công");
        } finally {
          set({ loading: false });
        }
      },

      refresh: async () => {
        try {
          set({ loading: true });
          const { user, fetchMe, setAccessToken } = get();
          const accessToken = await authService.refresh();

          setAccessToken(accessToken);

          if (!user) {
            await fetchMe();
          }
        } catch (error) {
          console.error(error);
          get().clearState();
          toast.error("Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!");
        } finally {
          set({ loading: false });
        }
      },

      fetchMe: async () => {
         try {
          set({ loading: true });
          const user = await authService.fetchMe();
          set({ user });
          toast.success("Tải thông tin người dùng thành công");
        } catch (error) {
          console.error(error);
          set({ user: null, accessToken: null });
          toast.error("Tải thông tin người dùng không thành công");
        } finally {
          set({ loading: false });
        }
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
