import { gql } from "@apollo/client";

export const Get_Search_Data = gql`
  query Search($searchStr: String!) {
    search(searchStr: $searchStr) {
      id
    }
  }
`;
