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


export const Create_Post_Report_MUTATION = gql`
mutation CreateReport($savePostreport: SavePostreportInput!, $token: String!) {
  createReport(savePostreport: $savePostreport, token: $token) {
    message
  }
}
`;


export const COMMENT_LIKE = gql`
  mutation CommentLike($id: Float!, $token: String!) {
    commentLike(id: $id, token: $token)
  }
`;



