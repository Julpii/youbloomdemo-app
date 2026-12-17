// Test-only data shaped like the real https://jsonplaceholder.typicode.com/users response.
// The app never imports this: it always calls the real API.
const make = (id, name, username, email, city, companyName, phone, website) => ({
  id,
  name,
  username,
  email,
  address: { street: 'Kulas Light', suite: 'Apt. 556', city, zipcode: '92998-3874', geo: { lat: '-37.3159', lng: '81.1496' } },
  phone,
  website,
  company: { name: companyName, catchPhrase: 'Multi-layered client-server neural-net', bs: 'harness real-time e-markets' },
})

export const users = [
  make(1, 'Leanne Graham', 'Bret', 'Sincere@april.biz', 'Gwenborough', 'Romaguera-Crona', '1-770-736-8031 x56442', 'hildegard.org'),
  make(2, 'Ervin Howell', 'Antonette', 'Shanna@melissa.tv', 'Wisokyburgh', 'Deckow-Crist', '010-692-6593 x09125', 'anastasia.net'),
  make(3, 'Clementine Bauch', 'Samantha', 'Nathan@yesenia.net', 'McKenziehaven', 'Romaguera-Jacobson', '1-463-123-4447', 'ramiro.info'),
  make(4, 'Patricia Lebsack', 'Karianne', 'Julianne.OConner@kory.org', 'South Elvis', 'Robel-Corkery', '493-170-9623 x156', 'kale.biz'),
  make(5, 'Chelsey Dietrich', 'Kamren', 'Lucio_Hettinger@annie.ca', 'Roscoeview', 'Keebler LLC', '(254)954-1289', 'demarco.info'),
  make(6, 'Mrs. Dennis Schulist', 'Leopoldo_Corkery', 'Karley_Dach@jasper.info', 'South Christy', 'Considine-Lockman', '1-477-935-8478 x6430', 'ola.org'),
  make(7, 'Kurtis Weissnat', 'Elwyn.Skiles', 'Telly.Hoeger@billy.biz', 'Howemouth', 'Johns Group', '210.067.6132', 'elvis.io'),
  make(8, 'Nicholas Runolfsdottir V', 'Maxime_Nienow', 'Sherwood@rosamond.me', 'Aliyaview', 'Abernathy Group', '586.493.6943 x140', 'jacynthe.com'),
  make(9, 'Glenna Reichert', 'Delphine', 'Chaim_McDermott@dana.io', 'Bartholomebury', 'Yost and Sons', '(775)976-6794 x41206', 'conrad.com'),
  make(10, 'Clementina DuBuque', 'Moriah.Stanton', 'Rey.Padberg@karina.biz', 'Lebsackbury', 'Hoeger LLC', '024-648-3804', 'ambrose.net'),
]
