import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserState } from "./types";
import { fetchUserAlbums, fetchUsers } from "./userThunk";


const initialState: UserState = {
  users: [],
  albums: [],

  userStatus: 'idle',
  userError: null,

  albumStatus: 'idle',
  albumError: null,

  selectedUserId: null,
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    selectUser: (state: UserState, action: PayloadAction<number>) => {
      state.selectedUserId = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.userStatus = 'loading'
        state.userError = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.userStatus = 'success'
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.userStatus = 'failed'
        state.userError = action.payload ?? 'Failed to fetch users'
      })

      .addCase(fetchUserAlbums.pending, (state) => {
        state.albumStatus = 'loading'
        state.albumError = null
      })
      .addCase(fetchUserAlbums.fulfilled, (state, action) => {
        state.albumStatus = 'success'
        state.albums = action.payload
      })
      .addCase(fetchUserAlbums.rejected, (state, action) => {
        state.albumStatus = 'failed'
        state.albumError = action.payload ?? 'Failed to get users album'
      })
  },
})

export const { selectUser } = userSlice.actions

export default userSlice.reducer