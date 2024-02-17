import { gql } from "@apollo/client";

const REGISTER_USER_MUTATION = gql`
  mutation CheckUserExistence($phoneNo: String!) {
    userexistOrNot(phoneNo: $phoneNo)
  }
`;

const SEND_OTP_MUTATION = gql`
  mutation SendOtps($sendOtp: SendOtp!) {
    sendOtps(sendOtp: $sendOtp)
  }
`;

const Verify_Otp_MUTATION = gql`
  mutation VerifyOTP($verifyOtp: VerifyOtp!) {
    verifyOtp(verifyOtp: $verifyOtp) {
      message
      token
    }
  }
`;

const File_Upload_MUTATION = gql`
  mutation uploadFile($file: Upload!, $purpose: Int!) {
    uploadFile(file: $file, purpose: $purpose)
  }
`;

const User_REGISTER_MUTATION = gql`
  mutation UserRegistration($registration: UserRegistrationInput!) {
    userRegistration(registration: $registration)
  }
`;

const Update_User_MUTATION = gql`
  mutation UpdateUser($updateUserInput: UpdateUserDto!) {
    UpdateUser(updateUserInput: $updateUserInput) {
      id
    }
  }
`;

export {
  REGISTER_USER_MUTATION,
  SEND_OTP_MUTATION,
  Verify_Otp_MUTATION,
  File_Upload_MUTATION,
  User_REGISTER_MUTATION,
  Update_User_MUTATION,
};
