import { gql } from "@apollo/client";

export const Promoted_Product_MUTATION = gql`
mutation PromoteProduct($id: Int!) {
    promoteProduct(id: $id)
  }
`;

export const UnPromoted_Product_MUTATION = gql`
mutation UnpromoteProduct($id: Int!) {
    unpromoteProduct(id: $id)
  }
`;
