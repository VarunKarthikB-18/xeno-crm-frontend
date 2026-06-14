import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { fetchMe, login } from '@/services/auth';
import type { LoginCredentials } from '@/types/auth';
import { clearToken, getToken, setToken } from '@/lib/storage';

export function useMe() {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: fetchMe,
    enabled: Boolean(getToken())
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => login(credentials),
    onSuccess: (data) => {
      const token = data.token ?? data.access_token;
      if (token) {
        setToken(token);
      }
      queryClient.invalidateQueries({ queryKey: ['auth', 'me'] });
    }
  });
}

export function useLogout() {
  const router = useRouter();

  return () => {
    clearToken();
    router.replace('/login');
  };
}