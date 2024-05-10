import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// const httpLink = createHttpLink({
//   uri: 'http://localhost:3004/graphql'
// });
const httpLink = createHttpLink({
  uri: 'http://localhost:3004/graphql', 
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default client;


// apolloClients.ts
// import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

// const httpLink = createHttpLink({
//   uri: 'http://localhost:3000/graphql', 
// });

// const httpLink1 = createHttpLink({
//   uri: 'http://localhost:3001/graphql', 
// });

// const httpLink2 = createHttpLink({
//   uri: 'http://localhost:3006/graphql', 
// });

// export const client0 = new ApolloClient({
//   link: httpLink,
//   cache: new InMemoryCache(),
// });
// export const client = new ApolloClient({
//   link: httpLink1,
//   cache: new InMemoryCache(),
// });

// export const client2 = new ApolloClient({
//   link: httpLink2,
//   cache: new InMemoryCache(),
// });


// import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
// import { setContext } from '@apollo/client/link/context';

// const httpLink = createHttpLink({
//   uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT!, // Replace with your GraphQL server endpoint
// });

// const authLink = setContext((_, { headers }) => {
//   const token = localStorage.getItem('Token')
//   // Get the authentication token from wherever it's stored (e.g., localStorage, cookies, etc.)
//   // const token = 'YOUR_TOKEN'; // Replace with your actual token retrieval logic

//   return {
//     headers: {
//       ...headers,
//       authorization: token ? `Bearer ${token}` : '', // Include the token in the Authorization header
//     },
//   };
// });

// const client = new ApolloClient({
//   link: authLink.concat(httpLink),
//   cache: new InMemoryCache(),
// });

// export default client;


