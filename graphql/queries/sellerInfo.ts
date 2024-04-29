import { gql } from "@apollo/client";

export const Get_Seller_Info = gql`
query {
  getSellerInfo {
    basicInfo {
      userName
      shopName
      shopDescription
      flatNo
      road
      area
      pincode
      connectlink
      city
      stateId
    }
    kycDetails {
      panCardNo
      aadharCardNo
      gstNo
      gstAddress
      panCardFront
      panCardBack
      aadharCardFront
      aadharCardBack
    }
    bankDetails {
      bankAccountNo
      bankAccountHolderName
      bankName
      bankIFSC
      bankBranchName
    }
  }
  }`;

export const Seller_All_Follower_MUTATION = gql`
query {
  findFollowes(id: 1) {
    id
    userId
    status
   userName
  }
}
`;