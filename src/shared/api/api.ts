import { Album } from "@/entities/album/model/types";
import { User } from "@/entities/user/model/types";
import { API_BASE_URL } from "./constants";
import { requestApi } from "./request";


export async function getUsers(): Promise<User[]> {
  const request = requestApi<User[]>(`${API_BASE_URL}/users`)
  return request
}


export async function getUserAlbums(userId: number): Promise<Album[]> {
  const request = requestApi<Album[]>(`${API_BASE_URL}/users/${userId}/albums`)
  return request
} 