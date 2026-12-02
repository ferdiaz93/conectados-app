import { httpClient } from "@/api/http-client";
import type { Profile } from "@/models/profile";
import type { User } from "@/models/user";

const PROFILE_PATH = "/api/app/me/profile";
const ACCOUNT_PATH = "/api/app/me";

export type UpdateProfilePayload = {
  name: string;
  email: string;
};

export async function getProfile(): Promise<Profile> {
  const { data } = await httpClient.get<Profile>(PROFILE_PATH);
  return data;
}

export async function updateProfile(payload: UpdateProfilePayload): Promise<Profile> {
  const { data } = await httpClient.patch<Profile>(PROFILE_PATH, payload);
  return data;
}

export async function deleteAccount(): Promise<void> {
  await httpClient.delete(ACCOUNT_PATH);
}

export function profileToUser(profile: Profile): User {
  return {
    id: String(profile.id),
    email: profile.email,
    name: profile.name,
  };
}
