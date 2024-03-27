export const bank_detail = async (bank_detailForm:any,sellerRegMutation:any) => {
    try {
      const result = await sellerRegMutation({
        variables:
        {
          bankDetails: {
            bankAccountNo: bank_detailForm.BankAccountNo,
            bankAccountHolderName: bank_detailForm.AccountHolderName,
            bankName: bank_detailForm.BranchName,
            bankIFSC: bank_detailForm.IFSCCode,
            bankBranchName: bank_detailForm.BankName
          }
        },
      });
      // console.log(result.data.sendOtps.message);
      return result;
    } catch (error) {
      console.error(error);
    }
  }