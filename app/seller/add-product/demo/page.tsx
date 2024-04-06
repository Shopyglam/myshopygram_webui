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
import TextField from '@material-ui/core/TextField';
import Chip from '@material-ui/core/Chip';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles(theme => ({
  chip: {
    margin: theme.spacing(0.5),
  },
}));

interface TextFieldChipProps {
  placeholder?: string;
}

const TextFieldChip: React.FC<TextFieldChipProps> = ({ placeholder = 'Add tag' }) => {
  const classes = useStyles();
  const [inputValue, setInputValue] = useState<string>('');
  const [chips, setChips] = useState<string[]>([]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleInputKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && inputValue.trim() !== '') {
      setChips(prevChips => [...prevChips, inputValue.trim()]);
      setInputValue('');
    }
  };

  const handleChipDelete = (chipToDelete: string) => {
    setChips(prevChips => prevChips.filter(chip => chip !== chipToDelete));
  };

  return (
    <div>
      <TextField
        placeholder={placeholder}
        value={inputValue}
        onChange={handleInputChange}
        onKeyPress={handleInputKeyPress}
      />
      <div>
        {chips.map(chip => (
          <Chip
            key={chip}
            label={chip}
            onDelete={() => handleChipDelete(chip)}
            className={classes.chip}
          />
        ))}
      </div>
    </div>
  );
};

export default TextFieldChip;
