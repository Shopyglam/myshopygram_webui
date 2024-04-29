import { gql } from "@apollo/client";

export const Active_Product_Query = gql`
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

export const InActive_Product_Query = gql`
query MyInactiveProducts {
  myInactiveProducts {
    id
    name
    description
    price
    status
    # Add other fields you want to fetch for each product
  }
}
`;


export const Promoted_Product_Query = gql`
query {
  myPromotedproducts {
    id
    name
    description
    price
  }
}
`;


