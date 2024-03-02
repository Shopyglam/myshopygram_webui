// import { ApolloClient, InMemoryCache } from '@apollo/client';
// const client = new ApolloClient({
//   uri: 'http://localhost:3000/graphql',
//   cache: new InMemoryCache(),
// });

// export default client;


import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:3000/graphql', // Replace with your GraphQL server endpoint
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('Token')
  // Get the authentication token from wherever it's stored (e.g., localStorage, cookies, etc.)
  // const token = 'YOUR_TOKEN'; // Replace with your actual token retrieval logic

  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : '', // Include the token in the Authorization header
    },
  };
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export default client;

