export const promotedProduct = async (
  id: any,
  promotedProductMutation: any
) => {
  try {
    const result = await promotedProductMutation({
      variables: {
        id: id,
      },
    });
    return result;
  } catch (error) {
    console.error(error);
  }
};

export const unPromotedProduct = async (
  id: any,
  unPromotedProductMutation: any
) => {
  try {
    const result = await unPromotedProductMutation({
      variables: {
        id: id,
      },
    });
    return result;
  } catch (error) {
    console.error(error);
  }
};
