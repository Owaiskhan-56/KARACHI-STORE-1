
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  Clock,
} from "lucide-react";

import api from "../services/api";
import Loader from "../components/common/Loader";
import ProductGrid from "../components/product/ProductGrid";

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get("/categories"),
          api.get("/products?isFeatured=true&limit=8"),
        ]);

        if (active) {
          setCategories(catRes.data.categories || []);
          setFeatured(prodRes.data.products || []);
        }
      } catch (error) {
        if (active) {
          toast.error("Could not load store products");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="space-y-20 bg-[#F5F5F5] pb-16">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#090909] text-white">

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 md:grid-cols-2 md:py-32">

          <div>
            <span className="inline-flex items-center gap-2 border border-[#D4AF37]/50 px-4 py-2 text-xs font-bold tracking-[3px] text-[#D4AF37]">
              <Sparkles size={14} />
              PREMIUM MEN'S FASHION
            </span>

            <h1 className="mt-7 text-5xl font-black leading-tight md:text-7xl">
              DRESS LIKE
              <span className="block text-[#D4AF37]">
                A LEGEND.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-300">
              Upgrade your style with premium men's clothing.
              Discover stylish shirts, T-shirts, hoodies and
              everyday essentials at Karachi Store.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products?gender=Men"
                className="flex items-center gap-3 bg-[#D4AF37] px-8 py-4 font-bold text-black transition hover:bg-white"
              >
                SHOP COLLECTION
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/products"
                className="border border-white/40 px-8 py-4 font-semibold transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                EXPLORE PRODUCTS
              </Link>
            </div>

            <div className="mt-12 flex gap-10 border-t border-white/10 pt-7">
              <div>
                <h3 className="text-2xl font-black text-[#D4AF37]">100%</h3>
                <p className="mt-1 text-xs text-gray-400">STYLE</p>
              </div>
              <div>
                <h3 className="text-2xl font-black text-[#D4AF37]">PREMIUM</h3>
                <p className="mt-1 text-xs text-gray-400">QUALITY</p>
              </div>
              <div>
                <h3 className="text-2xl font-black text-[#D4AF37]">2027</h3>
                <p className="mt-1 text-xs text-gray-400">COLLECTION</p>
              </div>
            </div>
          </div>

          {/* Fashion Image */}
          <div className="relative hidden md:block">
            <div className="absolute -inset-4 border border-[#D4AF37]/40" />

            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=85"
              alt="Premium men's fashion collection"
              className="relative h-[520px] w-full object-cover"
            />

            <div className="absolute bottom-5 left-5 bg-black/80 px-6 py-4 backdrop-blur">
              <p className="text-xs tracking-[3px] text-[#D4AF37]">
                KARACHI STORE
              </p>
              <h3 className="mt-1 text-xl font-bold">
                OWN YOUR STYLE.
              </h3>
            </div>
          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      {loading ? (
        <Loader />
      ) : (
        <>
          <section className="mx-auto max-w-7xl px-6">

            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold tracking-[4px] text-[#B38B24]">
                  FIND YOUR STYLE
                </p>
                <h2 className="mt-3 text-3xl font-black text-[#111827] md:text-4xl">
                  SHOP BY CATEGORY
                </h2>
              </div>

              <Link
                to="/products"
                className="flex items-center gap-2 text-sm font-bold text-[#A17B20] hover:underline"
              >
                VIEW ALL <ArrowRight size={16} />
              </Link>
            </div>

            {categories.length === 0 ? (
              <p className="text-gray-500">No categories yet.</p>
            ) : (
              <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                {categories.map((category) => (
                  <Link
                    key={category._id}
                    to={`/products?category=${category._id}&gender=Men`}
                    className="group overflow-hidden bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="aspect-[4/5] overflow-hidden bg-gray-200">
                      {category.image?.url ? (
                        <img
                          src={category.image.url}
                          alt={category.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-4xl font-black text-gray-400">
                          {category.name?.[0]}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between p-4">
                      <h3 className="font-bold text-gray-900">
                        {category.name}
                      </h3>
                      <ArrowRight
                        size={18}
                        className="text-[#B38B24] transition group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>

          {/* FEATURED PRODUCTS */}
          <section className="mx-auto max-w-7xl px-6">

            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold tracking-[4px] text-[#B38B24]">
                  HANDPICKED FOR YOU
                </p>
                <h2 className="mt-3 text-3xl font-black text-[#111827] md:text-4xl">
                  FEATURED PRODUCTS
                </h2>
              </div>

              <Link
                to="/products"
                className="flex items-center gap-2 text-sm font-bold text-[#A17B20] hover:underline"
              >
                VIEW ALL <ArrowRight size={16} />
              </Link>
            </div>

            <ProductGrid products={featured} />

          </section>
        </>
      )}

      {/* WHY KARACHI STORE */}
      <section className="bg-[#090909] px-6 py-20 text-white">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">
            <p className="text-xs font-bold tracking-[4px] text-[#D4AF37]">
              THE KARACHI STORE EXPERIENCE
            </p>

            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              WHY CHOOSE US?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            {[
              {
                icon: Award,
                title: "PREMIUM QUALITY",
                text: "Quality clothing with a focus on comfort and style.",
              },
              {
                icon: Truck,
                title: "FAST DELIVERY",
                text: "Get your favourite fashion delivered to your doorstep.",
              },
              {
                icon: ShieldCheck,
                title: "CASH ON DELIVERY",
                text: "Shop with confidence and pay when your order arrives.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="border border-white/10 bg-[#141414] p-9 text-center transition duration-300 hover:border-[#D4AF37]"
                >
                  <Icon
                    size={38}
                    className="mx-auto text-[#D4AF37]"
                  />

                  <h3 className="mt-5 font-bold tracking-wide">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {item.text}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-6 bg-[#D4AF37] px-6 py-16 text-center text-black">
        <h2 className="text-3xl font-black md:text-5xl">
          UPGRADE YOUR WARDROBE.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm text-black/70">
          Discover your next favourite outfit at Karachi Store.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-flex items-center gap-3 bg-black px-8 py-4 font-bold text-white transition hover:bg-[#222]"
        >
          SHOP NOW <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
};

export default Home;
