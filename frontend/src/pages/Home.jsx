import Hero from "../components/Layout/Hero";
import FeaturedCollection from "../components/Products/FeaturedCollection";
import FeatureSection from "../components/Products/FeatureSection";
import GenderCollectionSection from "../components/Products/GenderCollectionSection";
import NewArrivals from "../components/Products/NewArrivals";
import ProductDetails from "../components/Products/ProductDetails";
import ProductGrid from "../components/Products/ProductGrid";

const placeholderProducts = [
  {
    _id: 5,
    name: "Stylish Jacket",
    price: 799,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=1",
        altText: "Stylish Jacket 1",
      },
    ],
  },
  {
    _id: 6,
    name: "Casual Shirt",
    price: 599,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=2",
        altText: "Casual Shirt 1",
      },
    ],
  },
  {
    _id: 7,
    name: "Formal Pants",
    price: 1299,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=3",
        altText: "Formal Pants 1",
      },
    ],
  },
  {
    _id: 8,
    name: "Sneakers",
    price: 1999,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=4",
        altText: "Sneakers 1",
      },
    ],
  },
  {
    _id: 9,
    name: "Stylish Jacket",
    price: 799,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=1",
        altText: "Stylish Jacket 1",
      },
    ],
  },
  {
    _id: 10,
    name: "Casual Shirt",
    price: 599,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=2",
        altText: "Casual Shirt 1",
      },
    ],
  },
  {
    _id: 11,
    name: "Formal Pants",
    price: 1299,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=3",
        altText: "Formal Pants 1",
      },
    ],
  },
  {
    _id: 12,
    name: "Sneakers",
    price: 1999,
    image: [
      {
        url: "https://www.picsum.photos/500/500?random=4",
        altText: "Sneakers 1",
      },
    ],
  },
];

const Home = () => {
  return (
    <div>
      <Hero />
      <GenderCollectionSection />
      <NewArrivals />

      {/* Best Sellers */}
      <h2 className="text-3xl text-center font-bold">Best Seller</h2>
      <ProductDetails />

      <div className="container mx-auto">
        <h2 className="text-3xl text-center font-bold mb-4">
          Top Wears for Women
        </h2>
        <ProductGrid products={placeholderProducts} />
      </div>

      <FeaturedCollection />
      <FeatureSection />
    </div>
  );
};

export default Home;
