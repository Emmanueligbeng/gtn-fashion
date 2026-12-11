
import React, { useMemo, useState } from "react";
import productsData from "../data/productsData";
import ProductCard from "../components/ProductCard";
import "./Shop.css";

export default function Shop() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("latest");

  // Generate categories dynamically
  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        productsData.map((product) =>
          product.category || "Uncategorized"
        )
      ),
    ];

    return ["All", ...uniqueCategories];
  }, []);

  // Search, filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // Search products
    const searchTerm = query.trim().toLowerCase();

    if (searchTerm) {
      result = result.filter((product) => {
        const name = (product.name || "").toLowerCase();
        const description = (product.desc || "").toLowerCase();
        const productCategory = (product.category || "").toLowerCase();

        return (
          name.includes(searchTerm) ||
          description.includes(searchTerm) ||
          productCategory.includes(searchTerm)
        );
      });
    }

    // Filter by category
    if (category !== "All") {
      result = result.filter(
        (product) =>
          (product.category || "Uncategorized") === category
      );
    }

    // Sort products
    if (sort === "price-asc") {
      result.sort(
        (a, b) => Number(a.price || 0) - Number(b.price || 0)
      );
    } else if (sort === "price-desc") {
      result.sort(
        (a, b) => Number(b.price || 0) - Number(a.price || 0)
      );
    } else {
      result.sort(
        (a, b) => Number(b.id || 0) - Number(a.id || 0)
      );
    }

    return result;
  }, [query, category, sort]);

  // Reset all filters
  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setSort("latest");
  };

  const hasActiveFilters =
    query.trim() !== "" || category !== "All" || sort !== "latest";

  return (
    <main className="shop-page">

      {/* Shop Header */}
      <section className="shop-hero">
        <div className="shop-hero-content">
          <span className="shop-eyebrow">
            THE GTN COLLECTION
          </span>

          <h1>
            Discover Your <span>Style.</span>
          </h1>

          <p>
            Explore thoughtfully curated African fashion.
            Timeless pieces, beautiful details and effortless style.
          </p>
        </div>
      </section>

      {/* Shop Toolbar */}
      <section className="shop-container">

        <div className="shop-toolbar">

          <div className="shop-toolbar-top">
            <div className="shop-results">
              <h2>Our Collection</h2>
              <span>
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </span>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                className="clear-filters"
                onClick={clearFilters}
              >
                Clear filters <span>×</span>
              </button>
            )}
          </div>

          <div className="shop-controls">

            {/* Search */}
            <div className="search-wrapper">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>

              <input
                type="search"
                className="search"
                placeholder="Search the collection..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />

              {query && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* Category Filter */}
            <select
              className="shop-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </option>
              ))}
            </select>

            {/* Sorting */}
            <select
              className="shop-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort products"
            >
              <option value="latest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

          </div>
        </div>

        {/* Product Grid */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <div className="no-results">
              <div className="no-results-icon">⌕</div>

              <h3>No products found</h3>

              <p>
                We couldn't find any products matching your search.
                Try another keyword or explore our collection.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="reset-search"
              >
                Explore All Products
              </button>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
