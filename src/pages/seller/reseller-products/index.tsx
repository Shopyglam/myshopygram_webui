import React from 'react';
import SubHeader from '../../../component/subheader';
import { ResellerCard } from '../../../component/reseller-card';
import cardStyle from '../../myaccount/wishlist/style.module.css'
import { DynamicFabButton } from '../../../component/fabButton';
import SearchIcon from "@mui/icons-material/Search";
import { AFFILIATED_PRODUCT } from '../../../core/routes'
import { useRouter } from 'next/navigation';
import {PlusIcon} from '../../../public/icons/uiMaterialIcons';
import { resellerProducts } from '../../../data/pageTitles';

const ResellerProduct = () => {
    const router = useRouter();

    const goToAffiliatedProduct = () => {
        router.push(AFFILIATED_PRODUCT)
    }

    return (
        <div >
            <div className='flex items-center'>
                <SubHeader title={resellerProducts}/>
                <span onClick={goToAffiliatedProduct}>
                    <SearchIcon className='cursor-pointer'/>
                </span>
            </div>
            <div className={cardStyle.cardContainer}>
                <ResellerCard 
                  isProductHandle='Remove from my Shop'
                  postButton='Post'
                />
            </div>
            <div>
                <DynamicFabButton
                    iconName={<PlusIcon/>}
                    color="msSecondaryBgColor"
                    className="fabStyle"
                    onClick={goToAffiliatedProduct} />
            </div>
        </div>
    );
};

export default ResellerProduct;
