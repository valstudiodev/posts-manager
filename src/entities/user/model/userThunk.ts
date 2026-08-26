import { createAsyncThunk } from "@reduxjs/toolkit";
import { User } from "./types";
import { getUserAlbums, getUsers } from "@/shared/api/api";
import { Album } from "@/entities/album/model/types";


export const fetchUsers = createAsyncThunk<User[], void, { rejectValue: string }>(
  'user/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const users = await getUsers()
      return users
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message)
      }
      return rejectWithValue('Unknown error!')
    }
  })

export const fetchUserAlbums = createAsyncThunk<Album[], number, { rejectValue: string }>(
  'user/fetchUserAlbums',
  async (userId, { rejectWithValue }) => {
    try {
      const albums = await getUserAlbums(userId)
      return albums
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message)
      }
      return rejectWithValue('Unknown error!')
    }
  }
)