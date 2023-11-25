import { NextRouter } from 'next/router';

export const filterParams = (filter: any): Object => {
  Object.keys(filter).forEach(element => {
    if (filter[element] === '' || filter[element] === null || filter[element] === undefined) {
      delete filter[element];
    }
  });
  return { ...filter };
}
export const goBackPage = (router: NextRouter) => {
    router.back();
};
