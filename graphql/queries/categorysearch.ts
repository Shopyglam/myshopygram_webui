import { gql } from '@apollo/client';

export const GET_SUB_SUB_CATEGORY = gql`
  query searchBySubsubcategory($subsubcategoryName: String!) {
    searchBySubsubcategory(subsubcategoryName: $subsubcategoryName) {
      id
      path
      subsubcategoryName
      subsubcategoryId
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
