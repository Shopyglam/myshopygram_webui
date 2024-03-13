 
 export const addAddress = async (formData:any,UserAddressMutation:any) =>{
    try {
      const result = await UserAddressMutation({
        variables:{
          createAddressData: {
            fullName: formData.username,
            flatNo: "501",
            road: formData.Road,
            area: formData.Area,
            address: formData.Address,
            pincode: 400068,
            city: formData.City,
            state: formData.State,
            stateId: 1,
            addressType: 1,
            otherAddressType: formData.otheraddress,
            phoneNo: formData.number
          }
        },
      });
    } catch (error) {
    }
}