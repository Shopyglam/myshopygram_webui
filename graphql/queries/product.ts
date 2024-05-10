import { gql } from "@apollo/client";

export const Active_Product_Query = gql`
  query MyActiveProducts($token: String!) {
    myActiveproducts(token: $token) {
      status
      name
      sellerId
      category
      platformCommission
      thirdpartyproduct
      description
      styleno
      hsnCode
      weight
      reviews
      tags
      connectedpost
      affiliateCommission
      returnperiod
      promoted
      id
      stats
      totalQty
    }
  }
`;

export const InActive_Product_Query = gql`
  query MyInactiveProducts($token: String!) {
    myInactiveproducts(token: $token) {
      status
      name
      sellerId
      category
      platformCommission
      thirdpartyproduct
      description
      styleno
      hsnCode
      weight
      reviews
      tags
      connectedpost
      affiliateCommission
      returnperiod
      promoted
      id
      stats
      totalQty
    }
  }
`;

export const Promoted_Product_Query = gql`
  query MyPromotedproducts($token: String!) {
    myPromotedproducts(token: $token) {
      status
      name
      sellerId
      category
      platformCommission
      thirdpartyproduct
      description
      styleno
      hsnCode
      weight
      reviews
      tags
      connectedpost
      affiliateCommission
      returnperiod
      promoted
      id
      stats
      totalQty
    }
  }
`;

export const MyProduct_Query = gql`
query  Myproducts($userId : String!){
  myproducts(userId: $userId) {
    status
    name
    sellerId
    category
    platformCommission
    thirdpartyproduct
    description
    styleno
    hsnCode
    weight
    reviews
    tags
    connectedpost
    affiliateCommission
    returnperiod
    promoted
    id
    stats
    totalQty
}
}
`;


export const GET_AFFILIATED_PRODUCTS = gql`
  query FindAffiliatedProducts($token: String!, $start: Int, $length: Int, $searchStr: String) {
    findAffiliatedProducts(token: $token, start: $start, length: $length, searchStr: $searchStr) {
      status
      name
      sellerId
      category
      platformCommission
      thirdpartyproduct
      description
      styleno
      hsnCode
      weight
      reviews
      tags
      connectedpost
      affiliateCommission
      returnperiod
      promoted
      id
      stats
      totalQty
    }
  }
`;
