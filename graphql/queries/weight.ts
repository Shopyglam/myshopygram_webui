import { gql } from "@apollo/client";

export const GET_WEIGHTS = gql`
  query {
    weights {
      id
      name
      unit
      value
      status
    }
  }
`;