import { gql } from '@apollo/client';

export const GET_CATEGORIES = gql`
query GetCategories {
  categories {
    parentName
    parentId
  }
}
`;
export const GET_CATEGORIES_BY_PARENT_ID = gql`
  query categoriesByParentId($parentId: String!) {
    categoriesByParentId(parentId: $parentId) {
      id
      name
      description
    }
  }
`;
