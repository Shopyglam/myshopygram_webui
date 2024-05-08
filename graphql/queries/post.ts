import { gql } from "@apollo/client";

export const Get_Post_With_Id_Query = gql`
  query GetPost($id: Float!) {
    getPost(id: $id) {
      id
      totalLike
      totalViews
      totalClicks
      caption
    }
  }
`;

export const Get_Following_Post_Query = gql`
  query FindFollowingPosts($start: Float!, $length: Float!, $token: String!) {
    findFollowingPosts(start: $start, length: $length, token: $token) {
      id
      caption
    }
  }
`;

export const Get_Own_Post_Query = gql`
  query GetMyPosts($token: String!) {
    getMyPosts(token: $token) {
      id
      sellerStatus
      caption
    }
  }
`;

export const Get_All_Post_Query = gql`
  query GetAllPosts($start: Float!, $length: Float!) {
    getAllPosts(start: $start, length: $length) {
      id
      status
      caption
      sellerStatus
      sellerId
    }
  }
`;

export const Get_Recent_Post_Query = gql`
  query FindRecentPosts($start: Float!, $length: Float!) {
    findRecentPosts(start: $start, length: $length) {
      id
      sellerId
      status
      totalLike
      totalViews
      totalComment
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
      status
      userId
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
      thirdcategoriesId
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
