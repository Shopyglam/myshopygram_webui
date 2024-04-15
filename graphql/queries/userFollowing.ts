import { gql } from "@apollo/client";

export const User_Following_Query = gql`
query {
    findFollowings
  }
`;