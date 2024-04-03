'use client'
// import { useState } from 'react';
// import { useQuery, gql } from '@apollo/client';

// const GET_ALL_CATEGORIES = gql`
//   query {
//     getAllCategories {
//       id
//       parentId
//       parentName
//       name
//       description
//       gender
//       tatday
//       gstNo
//       status
//       type
//       tatpenalty
//       cancelpenalty
//       hasSubcategories
//       hasProduct
//     }
//   }
// `;

// export default function Home() {
//   const { loading, error, data } = useQuery(GET_ALL_CATEGORIES);
//   const [query, setQuery] = useState('');
//   const [paginate, setPaginate] = useState(8);

//   const search = (items: any[]) => {
//     return items.filter(
//       (item) =>
//         item.id.toString().toLowerCase().includes(query.toLowerCase())
//     );
//   };

//   const loadMore = () => {
//     setPaginate((prevPaginate) => prevPaginate + 8);
//   };

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>Error! {error.message}</div>;

//   const categories = data.getAllCategories;

//   return (
//     <div className="wrapper">
//       <div className="search-wrapper">
//         <label htmlFor="search-form">
//           <input
//             type="search"
//             name="search-form"
//             id="search-form"
//             className="search-input"
//             placeholder="Search for..."
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//           />
//           <span className="sr-only">Search categories here</span>
//         </label>
//       </div>

//       <ul className="card-grid">
//         {search(categories)
//           .slice(0, paginate)
//           .map((category: any) => (
//             <li key={category.id}>
//               <article className="card">
//                 <div className="card-content">
//                   <h2 className="card-name">{category.id}</h2>
//                 </div>
//               </article>
//             </li>
//           ))}
//       </ul>
//       <button onClick={loadMore}>Load More</button>
//     </div>
//   );
// }
import React, { useState } from 'react';
import Image from 'next/image';
import { Cropper } from 'react-cropper';
import 'cropperjs/dist/cropper.css';

const UploadAfterCrop: React.FC = () => {
  const [image, setImage] = useState<string | ArrayBuffer | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | ArrayBuffer | null>(null);
  const [cropper, setCropper] = useState<any>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    const reader = new FileReader();
    reader.onload = () => {
      setImage(reader.result);
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleCrop = () => {
    if (typeof cropper !== 'undefined') {
      setCroppedImage(cropper.getCroppedCanvas().toDataURL());
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleImageUpload} />
      {image && (
        <>
          <Cropper
            style={{ height: 400, width: '100%' }}
            aspectRatio={16 / 9}
            preview=".img-preview"
            src={image as string}
            onInitialized={(instance) => {
              setCropper(instance);
            }}
          />
          <button onClick={handleCrop}>Crop Image</button>
        </>
      )}
      {croppedImage && (
        <div>
          <h2>Cropped Image Preview</h2>
          <div className="img-preview" style={{ width: '100%', height: 300 }}>
            <Image src={croppedImage as string} alt="Cropped Image" layout="fill" />
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadAfterCrop;
