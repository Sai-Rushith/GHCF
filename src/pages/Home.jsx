
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flame,
  MapPin,
  Utensils,
  ShoppingBag,
  Sparkles,
  Clock,
  ChevronRight,
} from "lucide-react";

// Food categories based on Granny's actual menu
const categories = [
  {
    name: "Big Daddy Burgers",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
  },
  {
    name: "Crunchy Chicken",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700",
  },
  {
    name: "Korean Corndogs",
    image:
      "https://images.unsplash.com/photo-1619740455993-9e612b1af08a?w=700",
  },
  {
    name: "Ramen Bowls",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=700",
  },
  {
    name: "Chicken Buckets",
    image:
      "https://images.unsplash.com/photo-1513639776629-7b61b0ac7b74?w=700",
  },
  {
    name: "Side-Chick Burgs",
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700",
  },
];

// Featured items based on your supplied menu
const signatureItems = [
  {
    name: "Classic Daddy Burger",
    description: "A loaded burger packed with crispy goodness.",
    price: 229,
    variant: "Chicken",
    tag: "CUSTOMER FAVOURITE",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
  },
  {
    name: "Korean Fire Burger",
    description: "Bold Korean fire sauce with a spicy kick.",
    price: 269,
    variant: "Chicken",
    tag: "SPICY FAVOURITE",
    image:
      "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=700",
  },
  {
    name: "Crunchy Chicken",
    description: "Golden, crispy and juicy chicken pieces.",
    price: 199,
    variant: "2 Pieces · Classic",
    tag: "BEST SELLER",
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700",
  },
  {
    name: "Granny's Hot Nashville",
    description: "A fiery Nashville-style chicken burger.",
    price: 269,
    variant: "Chicken",
    tag: "MUST TRY",
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=700",
  },
];

function Home() {
  return (
    <div className="overflow-hidden bg-white text-[#171717]">

      {/* HERO SECTION */}
<section
  id="home"
  className="relative overflow-hidden bg-[#101010]"
>
  <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-orange-600/20 blur-[130px]" />

  <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 pt-8 pb-12 md:grid-cols-2 md:pt-10 md:pb-14 lg:px-10">

          {/* HERO CONTENT */}
          <div className="relative z-10 py-8">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-2">
              <Flame className="h-4 w-4 text-orange-500" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-400">
                The ultimate chicken experience
              </span>
            </div>

            <h1 className="text-5xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">

              CHICKEN

              <span className="block text-orange-500">
                SOO HOT
              </span>

              <span className="block">
                SOO GOOD.
              </span>

            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-gray-400 sm:text-lg">
              Big flavours. Crispy moments. Serious cravings.
              Experience the delicious side of Granny's Hot Chick.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/menu"
                className="group flex items-center gap-3 rounded-md bg-orange-600 px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-orange-900/30 transition hover:-translate-y-1 hover:bg-orange-500"
              >
                Order Now

                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </Link>

              <Link
                to="/locations"
                className="flex items-center gap-2 rounded-md border border-white/30 px-7 py-4 text-sm font-bold uppercase text-white transition hover:border-orange-500 hover:text-orange-500"
              >
                <MapPin className="h-4 w-4" />
                Find an Outlet
              </Link>

            </div>

            <div className="mt-12 flex flex-wrap gap-7 border-t border-white/10 pt-7">

              <div>
                <div className="flex items-center gap-2 text-orange-500">
                  <Flame size={19} />
                  <span className="text-sm font-black">BOLD</span>
                </div>
                <p className="mt-1 text-xs text-gray-400">
                  Flavours that hit different
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-orange-500">
                  <Sparkles size={19} />
                  <span className="text-sm font-black">CRISPY</span>
                </div>
                <p className="mt-1 text-xs text-gray-400">
                  Every bite matters
                </p>
              </div>

            </div>
          </div>

          {/* HERO FOOD IMAGE */}
          <div className="relative flex items-center justify-center">

            <div className="absolute h-[360px] w-[360px] rounded-full bg-orange-600/20 blur-[90px] sm:h-[480px] sm:w-[480px]" />

            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
              alt="Signature crispy chicken burger"
              className="relative z-10 w-full max-w-[590px] rounded-2xl object-cover shadow-2xl shadow-black/50"
            />

            <div className="absolute -bottom-5 -left-2 z-20 rounded-lg border border-orange-500/40 bg-[#202020] px-5 py-4 shadow-xl sm:bottom-5 sm:left-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-500">
                Granny's Special
              </p>

              <p className="mt-1 text-lg font-black text-white">
                HOT CHICK ENERGY!
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICE BENEFITS */}
      <section className="border-b border-gray-200 bg-white">

        <div className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">

          {[
            {
              icon: Utensils,
              title: "DINE IN",
              subtitle: "Enjoy it fresh",
            },
            {
              icon: ShoppingBag,
              title: "TAKE AWAY",
              subtitle: "Grab and go",
            },
            {
              icon: Flame,
              title: "GREAT TASTE",
              subtitle: "Made for cravings",
            },
            {
              icon: MapPin,
              title: "MULTIPLE OUTLETS",
              subtitle: "Find us near you",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex items-center justify-center gap-3 px-3 py-7 ${
                  index % 2 === 0 ? "border-r border-gray-100" : ""
                } sm:border-r sm:border-gray-100 sm:last:border-r-0`}
              >
                <Icon className="h-7 w-7 shrink-0 text-orange-600" />

                <div>
                  <p className="text-xs font-black tracking-wide sm:text-sm">
                    {item.title}
                  </p>

                  <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="bg-[#fafafa] py-20">

        <div className="mx-auto max-w-7xl px-5 lg:px-10">

          <div className="mb-10 flex items-end justify-between">

            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-600">
                Explore our flavours
              </p>

              <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
                WHAT'S YOUR CRAVING?
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                Something delicious for every mood.
              </p>
            </div>

            <Link
              to="/menu"
              className="hidden items-center gap-2 text-sm font-bold text-orange-600 transition hover:text-orange-700 sm:flex"
            >
              VIEW FULL MENU
              <ArrowRight size={17} />
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

            {categories.map((category) => (
              <Link
                to="/menu"
                key={category.name}
                className="group relative h-48 overflow-hidden rounded-xl bg-gray-200 shadow-sm sm:h-56"
              >

                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4">

                  <h3 className="text-sm font-black uppercase leading-snug text-white">
                    {category.name}
                  </h3>

                  <span className="mt-2 flex items-center gap-1 text-[10px] font-bold uppercase text-orange-400">
                    Explore
                    <ChevronRight size={13} />
                  </span>

                </div>
              </Link>
            ))}

          </div>

        </div>
      </section>

      {/* SIGNATURE DISHES */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-5 lg:px-10">

          <div className="text-center">

            <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-600">
              The favourites
            </p>

            <h2 className="mt-3 text-3xl font-black uppercase sm:text-5xl">
              GRANNY'S SIGNATURE HITS
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-gray-500">
              From legendary burgers to crispy chicken,
              discover the flavours everyone comes back for.
            </p>

          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {signatureItems.map((item) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:border-orange-300 hover:shadow-xl"
              >

                <div className="relative h-56 overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <span className="absolute left-3 top-3 rounded bg-orange-600 px-3 py-2 text-[9px] font-black tracking-wider text-white">
                    {item.tag}
                  </span>

                </div>

                <div className="p-5">

                  <h3 className="text-lg font-black">
                    {item.name}
                  </h3>

                  <p className="mt-2 min-h-10 text-xs leading-5 text-gray-500">
                    {item.description}
                  </p>

                  <p className="mt-3 text-xs font-semibold text-gray-400">
                    {item.variant}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">

                    <div>
                      <p className="text-[10px] uppercase text-gray-400">
                        Starting from
                      </p>

                      <p className="text-xl font-black">
                        ₹{item.price}
                      </p>
                    </div>

                    <Link
                      to="/menu"
                      className="flex items-center gap-2 rounded-md bg-[#171717] px-4 py-3 text-xs font-bold text-white transition hover:bg-orange-600"
                    >
                      ORDER
                      <ArrowRight size={15} />
                    </Link>

                  </div>
                </div>

              </article>
            ))}

          </div>

          <div className="mt-12 text-center">

            <Link
              to="/menu"
              className="inline-flex items-center gap-3 rounded-md bg-orange-600 px-8 py-4 text-sm font-black uppercase text-white shadow-lg transition hover:-translate-y-1 hover:bg-orange-700"
            >
              Explore Complete Menu
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </section>

      {/* CHICKEN BUCKET PROMOTION */}
      <section className="overflow-hidden bg-[#111111]">

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 md:grid-cols-2 lg:px-10 lg:py-20">

          <div className="order-2 md:order-1">

            <div className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-orange-500">
              <Flame size={15} />
              The hot chick special
            </div>

            <h2 className="mt-6 text-4xl font-black uppercase leading-tight text-white sm:text-5xl">

              BIG CRAVINGS.

              <span className="block text-orange-500">
                BIGGER BUCKETS.
              </span>

            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              Get together, bring your appetite and enjoy
              Granny's famous crispy chicken buckets.
            </p>

            <div className="mt-8 grid max-w-sm grid-cols-3 gap-3">

              {[
                { pieces: "9 PCS", price: "₹499" },
                { pieces: "12 PCS", price: "₹599" },
                { pieces: "15 PCS", price: "₹799" },
              ].map((bucket) => (
                <div
                  key={bucket.pieces}
                  className="rounded-lg border border-white/10 bg-[#202020] p-3 text-center"
                >
                  <p className="text-sm font-black text-white">
                    {bucket.pieces}
                  </p>

                  <p className="mt-1 text-lg font-black text-orange-500">
                    {bucket.price}
                  </p>
                </div>
              ))}

            </div>

            <Link
              to="/menu"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-orange-600 px-7 py-4 text-sm font-black uppercase text-white transition hover:bg-orange-500"
            >
              Get Your Bucket
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="relative order-1 md:order-2">

            <div className="absolute inset-10 rounded-full bg-orange-600/20 blur-[90px]" />

            <img
              src="https://images.unsplash.com/photo-1513639776629-7b61b0ac7b74?w=1000"
              alt="Crispy chicken bucket"
              loading="lazy"
              className="relative z-10 mx-auto max-h-[430px] w-full rounded-2xl object-cover shadow-2xl"
            />

          </div>

        </div>
      </section>

      {/* DINE IN / TAKEAWAY */}
      <section className="bg-[#fafafa] py-20">

        <div className="mx-auto max-w-7xl px-5 lg:px-10">

          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-widest text-orange-600">
              Your food. Your way.
            </p>

            <h2 className="mt-3 text-3xl font-black uppercase sm:text-4xl">
              HOW DO YOU WANT IT?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">

            <Link
              to="/menu"
              className="group relative flex min-h-72 items-end overflow-hidden rounded-2xl bg-black p-7 sm:p-10"
            >

              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000"
                alt="Restaurant dining experience"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="relative z-10">

                <Utensils className="mb-5 h-9 w-9 text-orange-500" />

                <h3 className="text-3xl font-black uppercase text-white">
                  DINE IN
                </h3>

                <p className="mt-2 text-sm text-gray-300">
                  Make it a delicious dining experience.
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-400">
                  EXPLORE MENU
                  <ArrowRight size={17} />
                </span>

              </div>
            </Link>

            <Link
              to="/menu"
              className="group relative flex min-h-72 items-end overflow-hidden rounded-2xl bg-black p-7 sm:p-10"
            >

              <img
                src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=1000"
                alt="Takeaway food"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              <div className="relative z-10">

                <ShoppingBag className="mb-5 h-9 w-9 text-orange-500" />

                <h3 className="text-3xl font-black uppercase text-white">
                  TAKE AWAY
                </h3>

                <p className="mt-2 text-sm text-gray-300">
                  Your favourite food, ready to grab and go.
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-400">
                  ORDER YOUR FOOD
                  <ArrowRight size={17} />
                </span>

              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* OUTLET SECTION */}
      <section className="bg-white py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-10">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-600">
              Find your nearest outlet
            </p>

            <h2 className="mt-4 text-4xl font-black uppercase leading-tight sm:text-5xl">
              ONE BRAND.

              <span className="block text-orange-600">
                MULTIPLE OUTLETS.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500">
              Choose your preferred Granny's Hot Chick outlet.
              Browse its menu and enjoy your favourite food
              through dine-in or takeaway.
            </p>

            <Link
              to="/locations"
              className="mt-8 inline-flex items-center gap-3 rounded-md bg-[#171717] px-7 py-4 text-sm font-black uppercase text-white transition hover:bg-orange-600"
            >
              Explore Our Outlets
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="relative overflow-hidden rounded-2xl bg-[#151515] p-8 sm:p-12">

            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-orange-600/20 blur-[70px]" />

            <div className="relative z-10">

              <MapPin className="h-12 w-12 text-orange-500" />

              <h3 className="mt-6 text-2xl font-black uppercase text-white">
                WHERE ARE YOU CRAVING FROM?
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Explore our available locations and
                select an outlet to start ordering.
              </p>

              <Link
                to="/locations"
                className="mt-7 flex w-full items-center justify-between rounded-lg border border-white/20 bg-white/5 px-5 py-4 text-sm font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
              >
                Find Your Outlet
                <ArrowRight size={18} />
              </Link>

            </div>
          </div>

        </div>
      </section>

      {/* BOTTOM BRAND BANNER */}
      <section className="bg-orange-600 px-5 py-12 text-center">

        <div className="mx-auto max-w-3xl">

          <p className="text-xs font-black uppercase tracking-[0.25em] text-orange-100">
            Granny's Hot Chick
          </p>

          <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-5xl">
            GOOD CHICKEN. BRIGHTER MOOD.
          </h2>

          <p className="mt-4 text-sm text-orange-50">
            Your next favourite meal is just a few clicks away.
          </p>

          <Link
            to="/menu"
            className="mt-7 inline-flex items-center gap-3 rounded-md bg-black px-8 py-4 text-sm font-black uppercase text-white transition hover:bg-[#272727]"
          >
            Order Your Favourites
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#101010] px-5 py-12 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-5">

          <div>

            <h2 className="text-2xl font-black italic text-orange-500">
              GRANNY'S
            </h2>

            <p className="mt-1 text-sm font-black tracking-widest">
              HOT CHICK
            </p>

            <p className="mt-4 max-w-xs text-xs leading-6 text-gray-500">
              Bold flavours. Crispy moments.
              Always worth it.
            </p>

          </div>

          <div>
            <h3 className="text-sm font-black uppercase">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <Link to="/" className="hover:text-orange-500">Home</Link>
              <Link to="/menu" className="hover:text-orange-500">Our Menu</Link>
              <Link to="/locations" className="hover:text-orange-500">Our Outlets</Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase">
              Information
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <Link to="/about" className="hover:text-orange-500">About Us</Link>
              <Link to="/contact" className="hover:text-orange-500">Contact</Link>
              <Link to="/orders" className="hover:text-orange-500">My Orders</Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase">
              Order Your Way
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <Utensils size={16} className="text-orange-500" />
                Dine In
              </p>

              <p className="flex items-center gap-2">
                <ShoppingBag size={16} className="text-orange-500" />
                Take Away
              </p>

              <p className="flex items-center gap-2">
                <Clock size={16} className="text-orange-500" />
                Freshly prepared food
              </p>
            </div>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Granny's Hot Chick. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default Home;
