'use client'
import { useState, useEffect } from 'react';
import { gql, useQuery } from '@apollo/client';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const GET_ALL_CATEGORIES = gql`
  query {
    getAllCategories {
      id
      name
    }
  }
`;

const CategoriesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [paginatedCategories, setPaginatedCategories] = useState<any[]>([]);
  const limit = 10;

  const { loading, error, data } = useQuery(GET_ALL_CATEGORIES);

  useEffect(() => {
    if (data) {
      const categories = data.getAllCategories.filter((category: any) =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      const offset = (currentPage - 1) * limit;
      setPaginatedCategories((prevCategories) => [
        ...prevCategories,
        ...categories.slice(offset, offset + limit),
      ]);
    }
  }, [data, searchTerm, currentPage]);

  useEffect(() => {
    function handleScroll() {
      if (
        window.innerHeight + document.documentElement.scrollTop !==
          document.documentElement.offsetHeight ||
        loading ||
        error
      ) {
        return;
      }
      setCurrentPage((prevPage) => prevPage + 1);
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, error]);

  if (loading && paginatedCategories.length === 0) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <Autocomplete
        disablePortal
        id="category-autocomplete"
        options={paginatedCategories}
        getOptionLabel={(option: any) => option.id}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Search categories" />}
        onChange={(event, value) => {
          setSearchTerm(value ? value.id : '');
          setCurrentPage(1);
        }}
      />
    </div>
  );
};

export default CategoriesPage;
