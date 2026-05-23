import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authApi } from '../../../api/auth.api.js';
import { useAuthStore } from '../../../store/authStore.js';

export function useLogin() {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: ({ data }) => {
      const { user, accessToken, refreshToken } = data.data;
      setAuth(user, accessToken, refreshToken);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === 'PROVIDER' ? '/dashboard' : '/');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Login failed'),
  });
}

export function useRegister() {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: ({ data }) => {
      const { user, accessToken, refreshToken } = data.data;
      setAuth(user, accessToken, refreshToken);
      toast.success('Account created successfully!');
      navigate(user.role === 'PROVIDER' ? '/dashboard' : '/');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Registration failed'),
  });
}

export function useLogout() {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  return () => {
    authApi.logout().finally(() => {
      logout();
      navigate('/login');
    });
  };
}
