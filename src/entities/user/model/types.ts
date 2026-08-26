import { Album } from "@/entities/album/model/types";

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    }
  },
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  }
}

export type RequestStatus =
  | 'idle'
  | 'success'
  | 'loading'
  | 'failed'


export interface UserState {
  users: User[];
  albums: Album[];

  userStatus: RequestStatus;
  userError: string | null;

  albumStatus: RequestStatus;
  albumError: string | null;

  selectedUserId: number | null;
}

export interface UsersListProps {
  users: User[]
}