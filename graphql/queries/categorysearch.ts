import { gql } from '@apollo/client';

export const GET_SUBSUBCATEGORY = gql`
  query searchBySubsubcategory($subsubcategoryName: String!) {
    searchBySubsubcategory(subsubcategoryName: $subsubcategoryName) {
      id
      path
      subsubcategoryName
    }
  }
`;
export const GET_CATEGORIES = gql`
  query {
    categories {
      parentName
      parentId
    }
  }
`;
