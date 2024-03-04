 
 export const addAddress = async (phonenumber:any,UserAddressMutation:any) =>{
    try {
      const result = await UserAddressMutation({
        variables:{
          createAddressData: {
            fullName: "John Doe",
            flatNo: "A123",
            road: "Main Street",
            area: "Downtown",
            pincode: 12345,
            city: "Cityville",
            stateId: 1,
            addressType: 1,
            otherAddressType: "Work",
            phoneNo: "123-456-7890"
          }
        },
      });
      // Assuming you want to do something with the result, like displaying a message
      console.log(result.data.sendOtps.message);
    } catch (error) {
      console.error(error);
    }
}