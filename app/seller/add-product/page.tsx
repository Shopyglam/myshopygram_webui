
import AddProduct from '@/components/Pages/seller/add-product/page';
import ImageCropper from '@/components/Shared/imageupload/page';
import React from 'react';

const Home: React.FC = () => {
    return (
        <div>
            <AddProduct />
            {/* <ImageCropper /> */}
        </div>
    );
};

export default Home;
