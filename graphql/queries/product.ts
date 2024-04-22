import { gql } from "@apollo/client";

export const Product_Query = gql`
query MyActiveProducts {
    myActiveProducts {
      id
      name
      description
      price
      status
    }
  }
`;