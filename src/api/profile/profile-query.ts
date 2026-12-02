import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";

import { useAuth } from "@/auth/auth-context";

import {
  deleteAccount,
  getProfile,
  profileToUser,
  updateProfile,
  type UpdateProfilePayload,
} from "./profile-api";

export const profileQueryKey = ["profile"] as const;

export function useProfileQuery() {
  const { isAuthenticated, user, updateUser } = useAuth();

  const query = useQuery({
    queryKey: profileQueryKey,
    queryFn: getProfile,
    enabled: isAuthenticated,
  });

  // Si el perfil cambió desde otro dispositivo (p. ej. el email), alineamos el
  // usuario de la sesión guardado en SecureStore con lo que devolvió el backend.
  useEffect(() => {
    if (!query.data || !user) {
      return;
    }

    const fresh = profileToUser(query.data);
    if (
      fresh.id === user.id &&
      (fresh.email !== user.email || fresh.name !== user.name)
    ) {
      void updateUser(fresh);
    }
  }, [query.data, user, updateUser]);

  return query;
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();
  const { updateUser } = useAuth();

  return useMutation({
    // La pantalla de edición muestra el error en el campo o con su propio toast.
    meta: { skipErrorToast: true },
    mutationFn: (payload: UpdateProfilePayload) => updateProfile(payload),
    onSuccess: (profile) => {
      queryClient.setQueryData(profileQueryKey, profile);
      void updateUser(profileToUser(profile));
    },
  });
}

export function useDeleteAccountMutation() {
  return useMutation({
    meta: { errorTitleKey: "settings.errors.deleteFailed" },
    mutationFn: deleteAccount,
  });
}
