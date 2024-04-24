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

// export const GET_CATEGORIES_BY_PARENT_ID = gql`
//   query GetCategoriesByParentId($parentId: String!) {
//     categoriesByParentId(parentId: $parentId) {
//       id
//       name
//       description
//       parentId
//       parentName
//       fixedFeelessThanEq500
//       fixedFeelessThanEq1000
//       fixedFeegreaterThanEq1000
//       platformCommision
//     }
//   }
// `;