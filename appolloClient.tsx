import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';

const httpLink = createHttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT!,
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
console.log("============>",process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT)
export default client;