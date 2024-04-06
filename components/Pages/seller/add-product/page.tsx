"use client";
import React, { useState, useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { FormControl, MenuItem, Select, Box, TextField, InputLabel, Button } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import Autocomplete from "@mui/material/Autocomplete";
import Chip from '@mui/material/Chip';
import { validateRequiredField, validateOnlyNumbers } from "@/helpers/formValidation";
import { MSButton } from "@/components/Shared/button/page";
import ProductMenu from "./product-menu/page";
import Color from "./color/page";
import { GET_WEIGHTS } from '@/graphql/queries/weight';
import Category from './category/page';

interface WeightOption {
  id: string;
  name: string;
  unit: string;
  value: number;
  status: string;
}

interface WeightData {
  weights: WeightOption[];
}

interface ChipData {
  [key: number]: string;
}

const AddProduct: React.FC = () => {
  const [formData, setFormData] = useState({
    brandName: "",
    styleNo: "",
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    tags: {} as ChipData,
    new: ""
  });

  const [errors, setErrors] = useState({
    brandName: "",
    styleNo: "",
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    new: ""
  });


  const { loading, error, data } = useQuery<WeightData>(GET_WEIGHTS);
  const [weightOptions, setWeightOptions] = useState<WeightOption[]>([]);
  const [newModal, setNewModal] = useState<boolean>(false);
  const [selectedOptions, setSelectedOptions] = useState<string>('');
  useEffect(() => {
    if (data && data.weights) {
      setWeightOptions(data.weights);
    }
  }, [data]);

  useEffect(() => {
    const combinedFormData = { ...formData };
    localStorage.setItem("formData", JSON.stringify(combinedFormData));
  }, [formData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "category") {
      localStorage.setItem("category", value);
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    if (name === 'styleNo' || name === 'hsnCode') {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateOnlyNumbers(value)
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateRequiredField(value)
      }));
    }
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setFormData((prevFormData) => ({
      ...prevFormData,
      productWeight: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      productWeight: validateRequiredField(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = {
      brandName: validateRequiredField(formData.brandName),
      styleNo: validateOnlyNumbers(formData.styleNo),
      category: validateRequiredField(formData.category),
      description: validateRequiredField(formData.description),
      productWeight: validateRequiredField(formData.productWeight),
      hsnCode: validateOnlyNumbers(formData.hsnCode),
      new: validateRequiredField(formData.new)
    };
    setErrors(newErrors);
    if (Object.values(newErrors).every(error => !error)) {
      window.location.href = "/seller/add-product/size/";
    }
  };

  const handleInputKeyDownChips = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const chipValue = (event.target as HTMLInputElement).value.trim();
      if (chipValue !== '') {
        const index = Object.keys(formData.tags).length;
        setFormData((prevFormData) => ({
          ...prevFormData,
          tags: {
            ...prevFormData.tags,
            [index]: chipValue,
          }
        }));
        (event.target as HTMLInputElement).value = '';
      }
    }
  };

  const handleDeleteChip = (indexToDelete: number) => () => {
    setFormData((prevFormData) => {
      const updatedChips = { ...prevFormData.tags };
      delete updatedChips[indexToDelete];
      return {
        ...prevFormData,
        tags: updatedChips,
      };
    });
  };

  const handlenewOnClick = () => {
    setNewModal(true);
  };

  const closeModal = () => {
    setNewModal(false);
  };
  const handleOpenModal = () => {
    setNewModal(true);
  };

  const handleCloseModal = () => {
    setNewModal(false);
  };

  const handleSelectedOptions = (options: string) => {
    setSelectedOptions(options);
  };
  return (
    <div className="flex mt-5">
      <div className="w-1/3 mr-4" style={{ boxShadow: "0px 4px 15px 0px #00000040", height: "260px" }}>
        <ProductMenu />
      </div>

      <div className="my-2 p-6 bg-white shadow rounded-lg w-full">
        <div>
          <h2 className="text-xl font-semibold mb-4">Product description</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <TextField
                  label="Brand Name"
                  variant="outlined"
                  required
                  className="mt-2"
                  type="text"
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleInputChange}
                  error={!!errors.brandName}
                  helperText={errors.brandName}
                />

                <TextField
                  label="Style No"
                  variant="outlined"
                  required
                  className="mt-2"
                  type="text"
                  name="styleNo"
                  value={formData.styleNo}
                  onChange={handleInputChange}
                  error={!!errors.styleNo}
                  helperText={errors.styleNo}
                />
              </div>
              <div>
                <TextField
                  required
                  label="Category"
                  name="Category"
                  aria-readonly
                  fullWidth
                  value={selectedOptions}
                  InputProps={{
                    readOnly: true,
                  }}
                  onClick={handleOpenModal}
                />
                {newModal && (
                  <Category open={newModal} onClose={handleCloseModal} onSelectedOptions={handleSelectedOptions} />
                )}
              </div>
              {/* <Autocomplete
                id="category-autocomplete"
                options={top100Films.map((option) => option.title)}
                value={formData.category}
                onChange={(event, newValue) => {
                  setFormData((prevFormData) => ({
                    ...prevFormData,
                    category: newValue || ""
                  }));
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    required
                    label="Category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    error={!!errors.category}
                    helperText={errors.category}
                  />
                )}
              /> */}

              <div className="grid grid-cols-2 gap-4">
                <TextField
                  label="Description"
                  variant="outlined"
                  required
                  className="mt-2"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  error={!!errors.description}
                  helperText={errors.description}
                />
                <FormControl fullWidth className="mt-2">
                  <InputLabel id="demo-simple-select-label">Product Weight</InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Product Weight"
                    value={formData.productWeight}
                    onChange={handleSelectChange}
                  >
                    <MenuItem disabled value="">
                      <p>Select product weight</p>
                    </MenuItem>
                    {weightOptions.map((option) => (
                      <MenuItem key={option.id} value={option.value}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {errors.productWeight && (
                  <p className="text-red-500">{errors.productWeight}</p>
                )}
              </div>

              <TextField
                className="mt-2"
                type="text"
                name="hsnCode"
                label="HSN Code"
                variant="outlined"
                value={formData.hsnCode}
                onChange={handleInputChange}
                error={!!errors.hsnCode}
                helperText={errors.hsnCode}
              />
              <div>
                <TextField
                  fullWidth
                  label="Tags"
                  variant="outlined"
                  onKeyDown={handleInputKeyDownChips}
                />
                <div style={{ marginTop: '1rem' }}>
                  {Object.entries(formData.tags).map(([index, chip]) => (
                    <Chip
                      key={index}
                      label={chip}
                      onDelete={handleDeleteChip(Number(index))}
                      style={{ marginRight: '0.5rem', marginBottom: '0.5rem' }}
                    />
                  ))}
                </div>
              </div>



            </div>

            <Color formData={formData} setFormData={setFormData} />
            <MSButton
              className="bgPurple w-1/2 my-10 rounded-full text-white"
              text="Next"
              type="submit"
            />
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;



const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  { title: 'The Dark Knight', year: 2008 },
  { title: '12 Angry Men', year: 1957 },
  { title: "Schindler's List", year: 1993 },
  { title: 'Pulp Fiction', year: 1994 },
  { title: 'The Lord of the Rings: The Return of the King', year: 2003 },
  { title: 'The Good, the Bad and the Ugly', year: 1966 },
  { title: 'Fight Club', year: 1999 },
  { title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001 },
  { title: 'Star Wars: Episode V - The Empire Strikes Back', year: 1980 },
  { title: 'Forrest Gump', year: 1994 },
  { title: 'Inception', year: 2010 },
  { title: 'The Lord of the Rings: The Two Towers', year: 2002 },
  { title: "One Flew Over the Cuckoo's Nest", year: 1975 },
  { title: 'Goodfellas', year: 1990 },
  { title: 'The Matrix', year: 1999 },
  { title: 'Seven Samurai', year: 1954 },
  { title: 'Star Wars: Episode IV - A New Hope', year: 1977 },
  { title: 'City of God', year: 2002 },
  { title: 'Se7en', year: 1995 },
  { title: 'The Silence of the Lambs', year: 1991 },
  { title: "It's a Wonderful Life", year: 1946 },
  { title: 'Life Is Beautiful', year: 1997 },
  { title: 'The Usual Suspects', year: 1995 },
  { title: 'Léon: The Professional', year: 1994 },
  { title: 'Spirited Away', year: 2001 },
  { title: 'Saving Private Ryan', year: 1998 },
  { title: 'Once Upon a Time in the West', year: 1968 },
  { title: 'American History X', year: 1998 },
  { title: 'Interstellar', year: 2014 },
  { title: 'Casablanca', year: 1942 },
  { title: 'City Lights', year: 1931 },
  { title: 'Psycho', year: 1960 },
  { title: 'The Green Mile', year: 1999 },
  { title: 'The Intouchables', year: 2011 },
  { title: 'Modern Times', year: 1936 },
  { title: 'Raiders of the Lost Ark', year: 1981 },
  { title: 'Rear Window', year: 1954 },
  { title: 'The Pianist', year: 2002 },
  { title: 'The Departed', year: 2006 },
  { title: 'Terminator 2: Judgment Day', year: 1991 },
  { title: 'Back to the Future', year: 1985 },
  { title: 'Whiplash', year: 2014 },
  { title: 'Gladiator', year: 2000 },
  { title: 'Memento', year: 2000 },
  { title: 'The Prestige', year: 2006 },
  { title: 'The Lion King', year: 1994 },
  { title: 'Apocalypse Now', year: 1979 },
  { title: 'Alien', year: 1979 },
  { title: 'Sunset Boulevard', year: 1950 },
  { title: 'Dr. Strangelove or: How I Learned to Stop Worrying and Love the Bomb', year: 1964 },
  { title: 'The Great Dictator', year: 1940 },
  { title: 'Cinema Paradiso', year: 1988 },
  { title: 'The Lives of Others', year: 2006 },
  { title: 'Grave of the Fireflies', year: 1988 },
  { title: 'Paths of Glory', year: 1957 },
  { title: 'Django Unchained', year: 2012 },
  { title: 'The Shining', year: 1980 },
  { title: 'WALL·E', year: 2008 },
  { title: 'American Beauty', year: 1999 },
  { title: 'The Dark Knight Rises', year: 2012 },
  { title: 'Princess Mononoke', year: 1997 },
  { title: 'Aliens', year: 1986 },
  { title: 'Oldboy', year: 2003 },
  { title: 'Once Upon a Time in America', year: 1984 },
  { title: 'Witness for the Prosecution', year: 1957 },
  { title: 'Das Boot', year: 1981 },
  { title: 'Citizen Kane', year: 1941 },
  { title: 'North by Northwest', year: 1959 },
  { title: 'Vertigo', year: 1958 },
  { title: 'Star Wars: Episode VI - Return of the Jedi', year: 1983 },
  { title: 'Reservoir Dogs', year: 1992 },
  { title: 'Braveheart', year: 1995 },
  { title: 'M', year: 1931 },
  { title: 'Requiem for a Dream', year: 2000 },
  { title: 'Amélie', year: 2001 },
  { title: 'A Clockwork Orange', year: 1971 },
  { title: 'Like Stars on Earth', year: 2007 },
  { title: 'Taxi Driver', year: 1976 },
  { title: 'Lawrence of Arabia', year: 1962 },
  { title: 'Double Indemnity', year: 1944 },
  { title: 'Eternal Sunshine of the Spotless Mind', year: 2004 },
  { title: 'Amadeus', year: 1984 },
  { title: 'To Kill a Mockingbird', year: 1962 },
  { title: 'Toy Story 3', year: 2010 },
  { title: 'Logan', year: 2017 },
  { title: 'Full Metal Jacket', year: 1987 },
  { title: 'Dangal', year: 2016 },
  { title: 'The Sting', year: 1973 },
  { title: '2001: A Space Odyssey', year: 1968 },
  { title: "Singin' in the Rain", year: 1952 },
  { title: 'Toy Story', year: 1995 },
  { title: 'Bicycle Thieves', year: 1948 },
  { title: 'The Kid', year: 1921 },
  { title: 'Inglourious Basterds', year: 2009 },
  { title: 'Snatch', year: 2000 },
  { title: '3 Idiots', year: 2009 },
  { title: 'Monty Python and the Holy Grail', year: 1975 },
];