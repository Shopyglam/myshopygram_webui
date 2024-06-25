import { gql } from "@apollo/client";

export const Get_Post_With_Id_Query = gql`
  query GetPost($id: Float!) {
    getPost(id: $id) {
       price
    sellerId
    totalLike
    totalViews
    shopName
    postmedias{
      postId
      mediaType
      media
      userId
    }
    id
    sellerImage
    sellerStatus
    caption
    }
  }
`;

export const Get_Following_Post_Query = gql`
  query FindFollowingPosts($start: Float!, $length: Float!, $token: String!) {
    findFollowingPosts(start: $start, length: $length, token: $token) {
      id
      totalViews
      totalClicks
      userId
      caption
      totalLike
      totalComment
      status
      sellerStatus
      series
      categoriesId
      thirdcategoriesId
      price
      productlink
      sellerId
      productId
      groupId
    }
  }
`;

export const Get_Own_Post_Query = gql`
  query GetMyPosts($token: String!) {
    getMyPosts(token: $token) {
      id
      totalViews
      totalClicks
      userId
      caption
      totalLike
      totalComment
      status
      sellerStatus
      series
      categoriesId
      thirdcategoriesId
      price
      productlink
      sellerId
      productId
      groupId
    }
  }
`;

export const Get_All_Post_Query = gql`
  query GetAllPosts($start: Float!, $length: Float!) {
    getAllPosts(start: $start, length: $length) {
      id
      totalViews
      totalClicks
      userId
      caption
      totalLike
      totalComment
      status
      sellerStatus
      series
      categoriesId
      thirdcategoriesId
      price
      productlink
      sellerId
      productId
      groupId
    }
  }
`;

export const Get_Recent_Post_Query = gql`
query FindRecentPosts($start: Float!, $length: Float!) {
  findRecentPosts(start: $start, length: $length) {
     price
    sellerId
    totalLike
    totalViews
    shopName
    postmedias{
      postId
      mediaType
      media
      userId
    }
    id
    sellerImage
    sellerStatus
    caption
  }
}
`;


export const Get_Trending_Post_Query = gql`
query FindRecentPosts($start: Float!, $length: Float!) {
  findRecentPosts(start: $start, length: $length) {
     price
    sellerId
    totalLike
    totalViews
    shopName
    postmedias{
      postId
      mediaType
      media
      userId
    }
    sellerImage
    sellerStatus
    caption
  }
}
`;

export const Get_Similar_Post_Query = gql`
  query SimilarCategoriesPosts(
    $id: Float!
    $start: Float!
    $length: Float!
    $sellerId: Float!
    $categoriesId: Float!
  ) {
    similarCategories(
      id: $id
      start: $start
      length: $length
      sellerId: $sellerId
      categoriesId: $categoriesId
    ) {
      id
      totalViews
      totalClicks
      userId
      caption
      totalLike
      totalComment
      status
      sellerStatus
      series
      categoriesId
      thirdcategoriesId
      price
      productlink
      sellerId
      productId
      groupId
    }
  }
`;

export const Get_Similar_Mix_Post_Query = gql`
  query SimilarCategoriesMixedPosts(
    $id: Float!
    $start: Float!
    $length: Float!
    $sellerId: Float!
    $categoriesId: Float!
    $thirdcategoriesId: Float!
  ) {
    similarcategoriesmixed(
      id: $id
      start: $start
      length: $length
      sellerId: $sellerId
      categoriesId: $categoriesId
      thirdcategoriesId: $thirdcategoriesId
    ) {
      id
      totalViews
      totalClicks
      userId
      caption
      totalLike
      totalComment
      status
      sellerStatus
      series
      categoriesId
      price
      productlink
      sellerId
      productId
      groupId
    }
  }
`;

export const Get_Seller_Id_Post_Query = gql`
  query FindSellerPosts($sellerId: Float!, $start: Float!, $length: Float!) {
    findSellerPosts(sellerId: $sellerId, start: $start, length: $length) {
      id
      totalViews
      totalClicks
      userId
      caption
      totalLike
      totalComment
      status
      sellerStatus
      series
      categoriesId
      thirdcategoriesId
      price
      productlink
      sellerId
      productId
      groupId
    }
  }
`;


export const Get_User_Like_Post_Query = gql`
query GetLikes($id: Float!, $start: Float!, $length: Float!) {
  findLikes(id: $id, start: $start, length: $length) {
    id
    totalViews
    totalClicks
    userId
    caption
    totalLike
    totalComment
    status
    sellerStatus
    series
    price
    productlink
    sellerId
    productId
    groupId
    createdAt
    updatedAt
    categoriesId
    thirdcategoriesId
    shopName
    sellerImage
    postmedias{
      postId
      mediaType
      media
      userId
    }
  }
}
`;



export const Get_Search_Post_Query = gql`
query SearchPosts($searchStr: String!) {
  search(searchStr: $searchStr) {
    price
    sellerId
    totalLike
    totalViews
    id
    sellerStatus
    caption
  }
}
`;

export const Get_My_Post_Query = gql`
query GetMyPosts($token: String!) {
  getMyPosts(token: $token) {
    id
    totalViews
    totalClicks
    userId
    caption
    totalLike
    totalComment
    status
    sellerStatus
    series
    price
    productlink
    sellerId
    productId
  }
}
`;


export const Get_Find_Comment = gql`
query FindComments($postId: Float!, $start: Float!, $length: Float!) {
  findComments(postId: $postId, start: $start, length: $length) {
    id
  }
}
`;



