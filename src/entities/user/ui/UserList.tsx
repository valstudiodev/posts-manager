import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { selectUsers } from "../model/userSelector";
import { selectUser } from "../model/userSlice";
import UserCard from "./UserCard";


function UserList() {
  const className = 'user-list'

  const dispatch = useAppDispatch()

  const users = useAppSelector(selectUsers)

  const handleClick = (userId: number): void => {
    dispatch(selectUser(userId))
  }

  return (
    <ul
      className={className}
    >
      {users.map((user) => (
        <li
          className={`${className}__item`}
          key={user.id}
          onClick={() => handleClick(user.id)}
        >
          <UserCard user={user} />
        </li>
      ))}
    </ul>
  );
}

export default UserList;