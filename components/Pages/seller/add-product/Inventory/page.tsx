'use client'
// import { useState, useEffect } from 'react';
// import { Button } from "@mui/material";
// const Inventorys = () => {

//   // Start 1Y-2Y
//   const [numbercount, setNumberCount] = useState<number>(1);

//   const numberincrement = () => {
//     setNumberCount(prevCount => prevCount + 1);
//   };

//   const numberdecrement = () => {
//     setNumberCount(prevCount => Math.max(1, prevCount - 1));
//   };

//   useEffect(() => {
//     localStorage.setItem('numbercount', numbercount.toString());
//   }, [numbercount]);
//   useEffect(() => {
//     console.log('1Y-2Y:', numbercount);
//   }, [numbercount]);

//   //End

//   // Start 2Y-3Y

//   const [number, setNumber] = useState<number>(1);

//   const incrementt = () => {
//     setNumber(prevCount => prevCount + 1);
//   };

//   const decrementt = () => {
//     setNumber(prevCount => Math.max(1, prevCount - 1));
//   };

//   useEffect(() => {
//     localStorage.setItem('number', number.toString());
//   }, [number]);
//   useEffect(() => {
//     console.log('2Y-3Y:', number);
//   }, [number]);

//   //End

//   // Start 18Y & Above

//   const [count, setCount] = useState<number>(1);

//   const increment = () => {
//     setCount(prevCount => prevCount + 1);
//   };

//   const decrement = () => {
//     setCount(prevCount => Math.max(1, prevCount - 1));
//   };

//   useEffect(() => {
//     localStorage.setItem('count', count.toString());
//   }, [count]);
//   useEffect(() => {
//     console.log(' 18Y & Above:', count);
//   }, [count]);
  
//   //End

//   useEffect(() => {
//     const storedNumberCount = localStorage.getItem('numbercount');
//     if (storedNumberCount) {
//       setNumberCount(parseInt(storedNumberCount));
//     }

//     const storedNumber = localStorage.getItem('number');
//     if (storedNumber) {
//       setNumber(parseInt(storedNumber));
//     }

//     const storedCount = localStorage.getItem('count');
//     if (storedCount) {
//       setCount(parseInt(storedCount));
//     }
//   }, []);
//   return (
//     <>
//       <div className="max-w-lg mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
//         <div className="mb-4 font-semibold">Color - Blue</div>
//         <div className="space-y-4">
//           <div className="flex justify-between items-center">
//             <div className="text-sm">1Y-2Y</div>
//             <div className="flex space-x-2">
//               <Button className="bg-gray-200 text-black" onClick={numberdecrement}>-</Button>
//               <div className="px-4 py-2 text-sm border">{numbercount}</div>
//               <Button className="bg-gray-200 text-black" onClick={numberincrement}>+</Button>
//             </div>
//           </div>
//           <div className="border-t my-4" />
//           <div className="flex justify-between items-center">
//             <div className="text-sm">2Y-3Y</div>
//             <div className="flex space-x-2">
//               <Button className="bg-gray-200 text-black" onClick={decrementt}>-</Button>
//               <div className="px-4 py-2 text-sm border">{number}</div>
//               <Button className="bg-gray-200 text-black" onClick={incrementt}>+</Button>
//             </div>
//           </div>
//           <div className="border-t my-4" />
//           <div className="flex justify-between items-center">
//             <div className="text-sm">18Y & Above</div>
//             <div className="flex space-x-2">
//               <Button className="bg-gray-200 text-black" onClick={decrement}>-</Button>
//               <div className="px-4 py-2 text-sm border">{count}</div>
//               <Button className="bg-gray-200 text-black" onClick={increment}>+</Button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Inventorys;


import { useEffect, useState } from "react";
import { Button } from "@mui/material";
interface FormData {
  selectedSizes: SelectedSizes;
}

interface SelectedSizeData {
  count: number;
}

interface SelectedSizes {
  [key: string]: SelectedSizeData;
}

const Inventorys: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ selectedSizes: {} });
  const [selectedSizes, setSelectedSizes] = useState<SelectedSizes>({});

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(existingFormData);
    setSelectedSizes(existingFormData.selectedSizes || {});
  }, []);

  const updateLocalStorage = (updatedSelectedSizes: SelectedSizes) => {
    const updatedFormData = { ...formData, selectedSizes: updatedSelectedSizes };
    localStorage.setItem("formData", JSON.stringify(updatedFormData));
    setFormData(updatedFormData);
  };

  const handleIncrement = (size: string) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        ...selectedSizes[size],
        count: (selectedSizes[size]?.count || 0) + 1
      }
    };
    setSelectedSizes(updatedSelectedSizes);
    updateLocalStorage(updatedSelectedSizes);
  };

  const handleDecrement = (size: string) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        ...selectedSizes[size],
        count: Math.max((selectedSizes[size]?.count || 0) - 1, 0)
      }
    };
    setSelectedSizes(updatedSelectedSizes);
    updateLocalStorage(updatedSelectedSizes);
  };

  return (
    <div>
      <div className="max-w-lg mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
        <div className="mb-4 font-semibold">Color - Blue</div>
        <div className="space-y-4">
          {Object.entries(selectedSizes).map(([size, data]) => (
            <div key={size} className="flex justify-between items-center">
              <div className="text-sm">{size}</div>
              <div className="flex space-x-2">
                <Button className="bg-gray-200 text-black" onClick={() => handleDecrement(size)}>-</Button>
                <div className="px-4 py-2 text-sm border">{data.count}</div>
                <Button className="bg-gray-200 text-black" onClick={() => handleIncrement(size)}>+</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventorys;
