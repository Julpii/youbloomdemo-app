import UserRow from './UserRow'

export default function UserList({ users }) {
  return (
    <ul className="-mx-3 divide-y divide-line border-y border-line">
      {users.map((user) => (
        <li key={user.id}>
          <UserRow user={user} />
        </li>
      ))}
    </ul>
  )
}
