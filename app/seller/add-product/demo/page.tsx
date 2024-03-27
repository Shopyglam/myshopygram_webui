'use client'
import { useState } from 'react';
import { useQuery, gql } from '@apollo/client';

const GET_ALL_CATEGORIES = gql`
  query {
    getAllCategories {
      id
      parentId
      parentName
      name
      description
      gender
      tatday
      gstNo
      status
      type
      tatpenalty
      cancelpenalty
      hasSubcategories
      hasProduct
    }
  }
`;

export default function Home() {
  const { loading, error, data } = useQuery(GET_ALL_CATEGORIES);
  const [query, setQuery] = useState('');
  const [paginate, setPaginate] = useState(8);

  const search = (items: any[]) => {
    return items.filter(
      (item) =>
        item.id.toString().toLowerCase().includes(query.toLowerCase())
    );
  };

  const loadMore = () => {
    setPaginate((prevPaginate) => prevPaginate + 8);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error! {error.message}</div>;

  const categories = data.getAllCategories;

  return (
    <div className="wrapper">
      <div className="search-wrapper">
        <label htmlFor="search-form">
          <input
            type="search"
            name="search-form"
            id="search-form"
            className="search-input"
            placeholder="Search for..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span className="sr-only">Search categories here</span>
        </label>
      </div>

      <ul className="card-grid">
        {search(categories)
          .slice(0, paginate)
          .map((category: any) => (
            <li key={category.id}>
              <article className="card">
                <div className="card-content">
                  <h2 className="card-name">{category.id}</h2>
                </div>
              </article>
            </li>
          ))}
      </ul>
      <button onClick={loadMore}>Load More</button>
    </div>
  );
}
