export const sellerFollowers = async (id:any,sellerRegMutation:any) => {
    try {
      const result = await sellerRegMutation({
        variables:{
                id: id
          }
      });
      return result;
    } catch (error) {
      console.error(error);
    }
  }