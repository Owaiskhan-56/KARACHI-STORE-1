
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import Loader from "../components/common/Loader";
import Pagination from "../components/common/Pagination";
import ProductGrid from "../components/product/ProductGrid";
import FilterSidebar from "../components/product/FilterSidebar";

const LIMIT = 9;

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");

  const page = Number(searchParams.get("page")) || 1;
  const sort = searchParams.get("sort") || "newest";

  useEffect(() => {
    api
      .get("/categories")
      .then((res) => setCategories(res.data.categories))
      .catch(() => toast.error("Could not load categories"));
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const params = Object.fromEntries(searchParams);
        const res = await api.get("/products", {
          params: { ...params, limit: LIMIT },
        });

        setProducts(res.data.products);
        setTotal(res.data.total);
        setPages(res.data.pages);
      } catch (error) {
        toast.error("Could not load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [searchParams]);

  useEffect(() => {
    setKeyword(searchParams.get("keyword") || "");
  }, [searchParams]);

  const updateParams = (changes) => {
    const next = new URLSearchParams(searchParams);

    Object.entries(changes).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });

    if (!("page" in changes)) next.delete("page");

    setSearchParams(next);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateParams({ keyword: keyword.trim() });
  };

  const handlePageChange = (newPage) => {
    updateParams({ page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearAll = () => {
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-2 md:p-4">

      {/* Top bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

        <div>
          <h1 className="text-2xl font-black text-[#111827]">
            Our <span className="text-[#C9A646]">Products</span>
          </h1>
          <p className="text-sm text-gray-500">
            {total} products found
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="flex flex-1 gap-2 md:max-w-sm"
        >
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search men's clothing..."
            className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none transition focus:border-[#C9A646] focus:ring-1 focus:ring-[#C9A646]"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#111827] px-5 text-sm font-semibold text-white transition hover:bg-[#C9A646] hover:text-black"
          >
            Search
          </button>
        </form>

        <select
          value={sort}
          onChange={(e) => updateParams({ sort: e.target.value })}
          className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#C9A646]"
        >
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Filters button */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="mb-4 w-full rounded-lg border border-[#C9A646] bg-[#111827] py-3 font-semibold text-[#D4AF37] transition hover:bg-[#C9A646] hover:text-black lg:hidden"
      >
        {showFilters ? "Hide Filters" : "Show Filters"}
      </button>

      <div className="grid gap-6 lg:grid-cols-4">

        {/* Sidebar */}
        <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <FilterSidebar
            categories={categories}
            params={Object.fromEntries(searchParams)}
            onChange={updateParams}
            onClear={clearAll}
          />
        </div>

        {/* Products */}
        <div className="rounded-xl bg-white p-3 shadow-sm lg:col-span-3 md:p-5">

          {loading ? (
            <Loader />
          ) : (
            <>
              <ProductGrid products={products} />

              <div className="mt-8 border-t border-gray-200 pt-5">
                <Pagination
                  page={page}
                  pages={pages}
                  onPageChange={handlePageChange}
                />
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Products;
