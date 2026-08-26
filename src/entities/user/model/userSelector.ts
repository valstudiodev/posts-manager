import { RootState } from "@/app/store/store";


export const selectUsers = (state: RootState) => state.user.users
export const selectAlbums = (state: RootState) => state.user.albums
export const selectUserStatus = (state: RootState) => state.user.userStatus
export const selectUserError = (state: RootState) => state.user.userError
export const selectAlbumStatus = (state: RootState) => state.user.albumStatus
export const selectAlbumError = (state: RootState) => state.user.albumError
export const selectSelectedUserId = (state: RootState) => state.user.selectedUserId