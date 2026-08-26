import { User } from "../model/types";
import '../styles/userStyles.scss';

interface UserCardProps {
  user: User
}

function UserCard({
  user,
}: UserCardProps): React.JSX.Element {
  const className = 'user-card'

  return (
    <article
      className={className}
    >
      <div className={`${className}__inner`}>
        <h3 className={`${className}__name`}>
          <span>Name:</span>
          {user.name}
        </h3>
        <div className={`${className}__email`}>
          <span>Email:</span>
          {user.email}
        </div>
        <div>
          <span>Username:</span>
          {user.username}
        </div>
        <div>
          <span>Company:</span>
          {user.company.name}
        </div>
      </div>
    </article>
  );
}

export default UserCard;