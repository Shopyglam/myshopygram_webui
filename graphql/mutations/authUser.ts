import { gql } from "@apollo/client";

export const REGISTER_USER_MUTATION = gql`
  mutation CheckUserExistence($phoneNo: String!) {
    userexistOrNot(phoneNo: $phoneNo)
  }
`;

export const SEND_OTP_MUTATION = gql`
mutation SendOTP($sendOtpInput: SendOtp!) {
  sendOtps(sendOtp: $sendOtpInput) {
    message
  }
}
`;

 
export const Verify_Otp_MUTATION = gql`
  mutation VerifyOTP($verifyOtp: VerifyOtp!) {
    verifyOtp(verifyOtp: $verifyOtp) {
      message
      token
    }
  }
`;