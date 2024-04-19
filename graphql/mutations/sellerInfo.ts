

import { gql } from "@apollo/client";
export const Seller_Reg_MUTATION = gql`
mutation SaveBasicInfo($sellerBasicInfo: SellerBasicInfo!) {
    saveBasicInfo(sellerBasicInfo: $sellerBasicInfo) {
      message
    }
  }
`;

export const Seller_Kyc_MUTATION = gql`
mutation SaveKYC($sellerKYC: SellerKYCInput!) {
    saveKYC(sellerKYC: $sellerKYC) {
      message
    }
  }
`;

export const Seller_Bank_Detail_MUTATION = gql`
mutation SaveBank($bankDetails: BankDetails!) {
    saveBank(bankDetails: $bankDetails) {
      message
    }
  }
`;


export const Seller_Follower_MUTATION = gql`
mutation Follow($id: Float!) {
  follow(id: $id)
}
`;

