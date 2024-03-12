import { gql } from "@apollo/client";

export const User_Me_Query = gql`
  query GetCurrentUser {
    GetCurrentUser {
      id
      userName
      userImage
      email
      firstName
      lastName
      gender
      phoneNo
      dateOfBirth
      currentRole
    }
  }
`;

export const Get_Address_Pincode = gql`
  query FindPostalPincode($pincode: Float!) {
    findPostalPincode(pincode: $pincode) {
      Name
      Description
      BranchType
      DeliveryStatus
      Circle
      District
      Division
      Region
      Block
      State
      Country
      Pincode
    }
  }
`;

export const Get_All_Address = gql`
query {
  addresses {
    id
    fullName
    flatNo
    road
    area
    city
    pincode
    stateId
    addressType
    otherAddressType
    phoneNo
    status
    userId
  }
}
`;

export const Get_All_State = gql`
query {
  states {
    id
    name
    code
  }
}
`;

export const Get_Address_With_Id= gql`
query GetAddress($id: Float!) {
  address(id: $id) {
    id
    fullName
    flatNo
    road
    area
    city
    pincode
    stateId
    addressType
    otherAddressType
    phoneNo
    status
    userId
    state
    address
  }
}
`;


