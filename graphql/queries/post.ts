import { gql } from "@apollo/client";

export const Get_Post_With_Id_Query = gql`
  query GetPost($id: Float!) {
    getPost(id: $id) {
      id
      totalLike
      totalViews
      totalClicks
      caption
    }
  }
`;

export const Get_Following_Post_Query = gql`
  query FindFollowingPosts($start: Float!, $length: Float!, $token: String!) {
    findFollowingPosts(start: $start, length: $length, token: $token) {
      id
      caption
    }
  }
`;
