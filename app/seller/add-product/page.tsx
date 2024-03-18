import AddProduct from '@/components/Pages/seller/add-product/page';
import ImageUpload from '@/components/Shared/imageupload/page';
import React from 'react';

const Home: React.FC = () => {
    return (
        <div>
            <AddProduct />
            <ImageUpload />
        </div>
    );
};

export default Home;
