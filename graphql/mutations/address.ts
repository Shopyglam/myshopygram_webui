import { gql } from "@apollo/client";
export const User_Address_MUTATION = gql`
  mutation CreateAddress($createAddressData: CreateAddressInput!) {
    createAddress(createAddressData: $createAddressData) {
      id
      fullName
      flatNo
      road
      area
      pincode
      address
      city
      stateId
      state
      addressType
      otherAddressType
      phoneNo
      status
    }
  }
`;