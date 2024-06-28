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
// defaultgsttaxid
// stats
// codAvalable
// customisedtat
// customisedaffiliatecommission
// tags
//  thirdpartyproduct
// category

export const Get_Product_By_Id = gql`
query GetProductById($productId: Float!) {
  getProductById(productId: $productId) {
    id
    name
    description
    styleno
    weight
    hsnCode
    platformCommission
    affiliateCommission
    status
    returnperiod
    sellerId
    promoted
    connectedpost
    returnable
    totalQty
    reviews{
      title
		description
      dislikes
      likes
      rating
      images
      author{
        userName
        firstName
        lastName
        id
      }
    }
    variants{
      id
      productId
      sizes{
        id
        gsttaxid
        name
        quantity
        sellingPrice
        mrp
      }
      color{
        assets
        name
        id
        colorCode
        status
      }
    }
  }
}
`;


// graphql/queries.ts
export const GET_ALL_PRODUCTS = gql`
  query GetAllProducts($token: String!) {
    getAllProducts(token: $token) {
      id
      name
      description
      styleno
      weight
      hsnCode
      reviews {
        rating
        title
        images
        author {
          id
          firstName
          lastName
          userName
        }
        sellingPrice
        likes
        description
        dislikes
        createdAt
      }
      platformCommission
      affiliateCommission
      category {
        category1Id
        category2Id
        categorypath
        category1Name
        category2Name
        category3Name
        category4Name
      }
      stats {
        sold
        view
        return
      }
      returnperiod
      status
      sellerId
      promoted
      connectedpost
      returnable
      totalQty
      thirdpartyproduct {
        url
        platform
      }
      variants {
        id
        color {
          id
          name
          assets
          status
          colorCode
        }
        status
        productId
        sizes {
          id
          mrp
          name
          gsttaxid
          quantity
          sellingPrice
        }
      }
    }
  }
`;
