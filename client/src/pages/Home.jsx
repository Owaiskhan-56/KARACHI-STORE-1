import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import Loader from "../components/common/Loader";
import ProductGrid from "../components/product/ProductGrid";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load categories and featured products together
  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get("/categories"),
          api.get("/products?isFeatured=true&limit=8"),
        ]);
        setCategories(catRes.data.categories);
        setFeatured(prodRes.data.products);
      } catch (error) {
        toast.error("Could not load the home page data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="space-y-14">
      {/* 1. Banner */}
      <section className="rounded-2xl bg-gradient-to-r from-primary to-primary-dark px-6 py-16 text-center text-white">
        <p className="text-sm uppercase tracking-widest text-gold">Sindhi Culture, Your Style</p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          Traditional Sindhi Dresses
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-gray-200">
          Ajrak, Sindhi topi, embroidered shalwar kameez and more, for men and women.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/products?gender=Men"
            className="rounded bg-gold px-6 py-3 font-semibold text-primary-dark hover:opacity-90"
          >
            Shop Men
          </Link>
          <Link
            to="/products?gender=Women"
            className="rounded border border-white px-6 py-3 font-semibold hover:bg-white hover:text-primary"
          >
            Shop Women
          </Link>
        </div>
      </section>

      {loading ? (
        <Loader />
      ) : (
        <>
          {/* 2. Categories */}
          <section>
            <h2 className="mb-6 text-2xl font-bold text-primary">Shop by Category</h2>

            {categories.length === 0 ? (
              <p className="text-gray-500">No categories yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {categories.map((category) => (
                  <Link
                    key={category._id}
                    to={`/products?category=${category._id}`}
                    className="group overflow-hidden rounded-lg bg-white text-center shadow hover:shadow-lg"
                  >
                    <div className="aspect-square overflow-hidden bg-gold/20">
                      {category.image?.url ? (
                        <img
                          src={category.image.url}
                          alt={category.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-5xl font-bold text-primary">
                          {category.name[0]}
                        </div>
                      )}
                    </div>
                    <p className="p-3 font-semibold text-gray-800">{category.name}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* 3. Featured products */}
          <section>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-primary">Featured Products</h2>
              <Link to="/products" className="text-sm font-semibold text-gold hover:underline">
                View all
              </Link>
            </div>
            <ProductGrid products={featured} />
          </section>

          {/* 4. Why choose us */}
          <section className="grid gap-4 text-center md:grid-cols-3">
            {[
              { title: "Authentic Sindhi Craft", text: "Made by skilled artisans" },
              { title: "Cash on Delivery", text: "Pay when your order arrives" },
              { title: "Free Shipping", text: "On orders above Rs. 5,000" },
            ].map((item) => (
              <div key={item.title} className="rounded-lg bg-white p-6 shadow">
                <h3 className="font-bold text-primary">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
};

export default Home;