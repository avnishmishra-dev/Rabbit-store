import { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../components/Products/FilterSidebar";
import SortOptions from "../components/Products/SortOptions";
import ProductGrid from "../components/Products/ProductGrid";

const Collections = () => {
  const [products, setProducts] = useState([]);
  const sidebarRef = useRef(null);
  const filterButtonRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen((isSidebarOpen) => !isSidebarOpen);
  };

  const handleClickOutside = (event) => {
    const clickedOutsideSidebar =
      sidebarRef.current && !sidebarRef.current.contains(event.target);
    const clickedOutsideButton =
      filterButtonRef.current &&
      !filterButtonRef.current.contains(event.target);

    if (clickedOutsideSidebar && clickedOutsideButton) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    //add event listener for clicks.
    document.addEventListener("mousedown", handleClickOutside);

    //remove/cleanup the event listener when the component unmounts
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const fetchedProducts = [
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
      setProducts(fetchedProducts);
    }, 1000);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row">
      {/* Mobile Filter button */}
      <button
        ref={filterButtonRef}
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex justify-center items-center"
      >
        <FaFilter className="mr-2" /> Filters
      </button>

      {/* Filter Sidebar */}
      <div
        ref={sidebarRef}
        className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-y-auto transition-transform duration-300 lg:translate-x-0 lg:static`}
      >
        <FilterSidebar />
      </div>

      <div className="grow p-4">
        <h2 className="text-2xl uppercase mb-4">All Collections</h2>

        {/* Sort Options */}
        <SortOptions />

        {/* Product Grid */}
        <ProductGrid products={products} />
      </div>
    </div>
  );
};

export default Collections;
