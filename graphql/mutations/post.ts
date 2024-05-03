import { gql } from "@apollo/client";
  export const Create_Post_MUTATION = gql`
  mutation CreatePost($createPostInput: SavePostInput!, $token: String!) {
    createPost(createPostInput: $createPostInput, token: $token) {
      id
      caption
      sellerId
      productId
    }
  }
`;