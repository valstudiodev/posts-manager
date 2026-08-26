import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import AlbumList from "@/entities/album/ui/AlbumList";
import { selectSelectedUserId, selectUserError, selectUsers, selectUserStatus } from "@/entities/user/model/userSelector";
import { fetchUserAlbums, fetchUsers } from "@/entities/user/model/userThunk";
import UserList from "@/entities/user/ui/UserList";
import { Container, Section, Wrapper } from "@/shared";
import Message from "@/shared/Message/Message";
import { useEffect } from "react";

function UsersPage(): React.JSX.Element {

  const dispatch = useAppDispatch()

  const users = useAppSelector(selectUsers)
  const usersStatus = useAppSelector(selectUserStatus)
  const usersError = useAppSelector(selectUserError)

  const selectedUserId = useAppSelector(selectSelectedUserId)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch]);

  useEffect(() => {
    if (selectedUserId === null) return

    dispatch(fetchUserAlbums(selectedUserId))

  }, [dispatch, selectedUserId]);

  if (usersStatus === 'loading') {
    return <div className="text-center text-4xl
    absolute top-1/2 left-1/2
    -translate-x-1/2 -translate-y-1/2">
      Loading...
    </div>
  }

  if (usersStatus === 'failed')
    return <Message type="error">{usersError}</Message>

  if (usersStatus === 'success' && users.length === 0) {
    return <div>Users not found.</div>
  }

  return (
    <Section className="users-section">
      <Container>
        <h1 className="text-5xl text-center mb-10">Users Albums</h1>
        <Wrapper
          className="users-section__wrap
          flex gap-10 flex-wrap">
          <UserList />
          <AlbumList />
        </Wrapper>
      </Container>
    </Section>
  );
}

export default UsersPage;