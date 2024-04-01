'use client'

// import { useEffect, useState } from 'react';
// import { Grid, TextField, Button } from '@mui/material';

// interface FormValues {
//   MRP: string;
//   sellingPrice: string;
//   GST: string;
//   selectedSizes: { [key: string]: string };
// }

// interface NewPageProps {
//   MRP: string;
//   sellingPrice: string;
//   GST: string;
// }

// const PriceControl: React.FC<NewPageProps> = ({ MRP, sellingPrice, GST }) => {
//   const [formData, setFormData] = useState<FormValues>({
//     MRP: '',
//     sellingPrice: '',
//     GST: '',
//     selectedSizes: {} 
//   });

//   useEffect(() => {
//     const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
//     setFormData(existingFormData);
//   }, []);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prevState => ({
//       ...prevState,
//       [name]: value
//     }));
//     localStorage.setItem("formData", JSON.stringify({ ...formData, [name]: value }));
//   };

//   return (
//     <div className="my-8">
//       <form>
//         <Grid container spacing={2}>

//         <Grid item xs={12}>
//             <h2>Selected Sizes</h2>
//             <ul>
//               {Object.keys(formData.selectedSizes).map((size) => (
//                 <li key={size}>{size}</li>
//               ))}
//             </ul>
//           </Grid>
//           <Grid item xs={6}>
//             <TextField
//               label="MRP"
//               variant="outlined"
//               fullWidth
//               value={formData.MRP || MRP}
//               onChange={handleChange}
//               name="MRP"
//             />
//           </Grid>
//           <Grid item xs={6}>
//             <TextField
//               label="Selling Price"
//               variant="outlined"
//               fullWidth
//               value={formData.sellingPrice || sellingPrice}
//               onChange={handleChange}
//               name="sellingPrice"
//             />
//           </Grid>
//           <Grid item xs={12}>
//             <TextField
//               label="GST"
//               variant="outlined"
//               fullWidth
//               value={formData.GST || GST}
//               onChange={handleChange}
//               name="GST"
//             />
//           </Grid>
//         </Grid>
//         <Grid container spacing={2} className="py-12 justify-end">
//           <Grid item xs={4}>
//             <Button variant="outlined" fullWidth>Cancel</Button>
//           </Grid>
//           <Grid item xs={4}>
//             <Button variant="contained" color="primary" fullWidth>Done</Button>
//           </Grid>
//         </Grid>
//       </form>
//     </div>
//   );
// }

// export default PriceControl;


import { useEffect, useState } from 'react';
import { Grid, TextField, Button } from '@mui/material';

interface FormValues {
  MRP: string;
  sellingPrice: string;
  GST: string;
  selectedSizes: { [key: string]: { MRP: string; sellingPrice: string; GST: string } };
}

interface NewPageProps {
  MRP: string;
  sellingPrice: string;
  GST: string;
}

const PriceControl: React.FC<NewPageProps> = ({ MRP: defaultMRP, sellingPrice: defaultSellingPrice, GST: defaultGST }) => {
  const [formData, setFormData] = useState<FormValues>({
    MRP: '',
    sellingPrice: '',
    GST: '',
    selectedSizes: {}
  });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(existingFormData);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    localStorage.setItem("formData", JSON.stringify({ ...formData, [name]: value }));
  };

  return (
    <div className="my-8">
      <form>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <h2>Selected Sizes</h2>
            <ul>
              {Object.keys(formData.selectedSizes).map((size) => (
                <li key={size}>{size}</li>
              ))}
            </ul>
          </Grid>
          {Object.keys(formData.selectedSizes).map((size) => (
            <>
              <Grid item xs={6} key={`${size}-MRP`}>
                <TextField
                  label={`MRP (${size})`}
                  variant="outlined"
                  fullWidth
                  value={formData.selectedSizes[size].MRP || defaultMRP}
                  onChange={handleChange}
                  name={`MRP-${size}`}
                />
              </Grid>
              <Grid item xs={6} key={`${size}-sellingPrice`}>
                <TextField
                  label={`Selling Price (${size})`}
                  variant="outlined"
                  fullWidth
                  value={formData.selectedSizes[size].sellingPrice || defaultSellingPrice}
                  onChange={handleChange}
                  name={`sellingPrice-${size}`}
                />
              </Grid>
              <Grid item xs={12} key={`${size}-GST`}>
                <TextField
                  label={`GST (${size})`}
                  variant="outlined"
                  fullWidth
                  value={formData.selectedSizes[size].GST || defaultGST}
                  onChange={handleChange}
                  name={`GST-${size}`}
                />
              </Grid>
            </>
          ))}
        </Grid>
        <Grid container spacing={2} className="py-12 justify-end">
          <Grid item xs={4}>
            <Button variant="outlined" fullWidth>Cancel</Button>
          </Grid>
          <Grid item xs={4}>
            <Button variant="contained" color="primary" fullWidth>Done</Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
}

export default PriceControl;
