// Turns a user record into the labelled groups shown on the detail page.
// Keeping this out of the component means the page only has to render, not decide what to show.
export function getProfileFacts(user) {
  const { email, phone, website, company, address } = user

  return [
    {
      title: 'Contact',
      facts: [
        { label: 'Email', value: email },
        { label: 'Phone', value: phone, mono: true },
        { label: 'Website', value: website },
      ],
    },
    {
      title: 'Organisation',
      facts: [
        { label: 'Name', value: company.name },
        { label: 'Motto', value: company.catchPhrase },
      ],
    },
    {
      title: 'Location',
      facts: [
        { label: 'Address', value: `${address.street}, ${address.suite}` },
        { label: 'City', value: address.city },
        { label: 'Zip code', value: address.zipcode, mono: true },
        { label: 'Coordinates', value: `${address.geo.lat}, ${address.geo.lng}`, mono: true },
      ],
    },
  ]
}
