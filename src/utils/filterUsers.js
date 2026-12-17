// Search is plain derived data: the same list and the same query always give the same result.
// Matches name, email or organisation, ignoring case and surrounding spaces.
export function filterUsers(users, query) {
  const needle = query.trim().toLowerCase()
  if (needle === '') return users

  return users.filter((user) =>
    [user.name, user.email, user.company.name].some((field) => field.toLowerCase().includes(needle)),
  )
}
