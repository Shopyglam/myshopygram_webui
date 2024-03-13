export const addKyc = async (formData:any,sellerRegMutation:any) => {
    try {
      const result = await sellerRegMutation({
        variables:{
            sellerKYC: {
              panCardNo: "AKDOEKD876",
              aadharCardNo: "123456789012",
              gstNo: "GST123456",
              gstAddress: "123 Main Street",
              aadharCardFront: "base64-encoded-image-front",
              aadharCardBack: "base64-encoded-image-back",
              panCardFront: "base64-encoded-image-front",
              panCardBack: "base64-encoded-image-back"
            }
          }
      });
      // console.log(result.data.sendOtps.message);
      return result;
    } catch (error) {
      console.error(error);
    }
  }