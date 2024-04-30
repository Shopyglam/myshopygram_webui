export const sellerReg = async (formData:any,sellerRegMutation:any) => {
    try {
      const result = await sellerRegMutation({
        variables: {
            sellerBasicInfo: {
             shopName: formData.shopname,
              sellerImage: "dan.jpg",
              userName: formData.username,
              shopDescription: formData.message,
            //   flatNo: "123",
              road: formData.Road,
              area: formData.Area,
              pincode:40069 ,//formData.Pincode,
              city:'mumbai', //formData.city,
              stateId:  1,//formData.id,
              flatNo:"501 j wing"
            //   connectlink: 1234567890
            }
          },
      });
      // console.log(result.data.sendOtps.message);
      return result;
    } catch (error) {
      console.error(error);
    }
  }