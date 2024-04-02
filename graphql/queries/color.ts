import { gql } from "@apollo/client";

export const GET_COLORS = gql`
  query {
    colors {
      id
      name
      colorCode
      status
    }
  }
`;
