import { gql } from '@apollo/client';

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      parentName
      parentId
      hasProduct
      fixedFeelessThanEq500
      fixedFeelessThanEq1000
      fixedFeegreaterThanEq1000
      platformCommision
    }
  }
`;

export const GET_CATEGORIES_BY_PARENT_ID = gql`
  query GetCategoriesByParentId($parentId: String!, $hasProduct: Int!) {
    categoriesByParentId(parentId: $parentId, hasProduct: $hasProduct) {
      id
      name
      type
      parentId
      hasProduct
      fixedFeelessThanEq500
      fixedFeelessThanEq1000
      fixedFeegreaterThanEq1000
      platformCommision
    }
  }
`;
