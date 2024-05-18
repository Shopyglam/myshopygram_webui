import { gql } from "@apollo/client";

export const Get_Product_Weight = gql`
query {
  weights {
    id
    value
    status
    unit
    name
  }
}
`;