import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

import Header from "../../Layout/Header";
import Footer from "../../Layout/Footer";
// import ProductDetails from "../components/products/ProductDetails";
// import SuggestedProduct from "../components/products/SuggestedProduct";
import type { RootState } from "../../../redux/store";
import type { EventListItem } from "../../../redux/reducers/event";
import type { ProductListItem } from "../../../redux/reducers/product";

const ProductDetailsPage = () => {
  const { allProducts } = useSelector((state: RootState) => state.product);
  const { allEvents } = useSelector((state: RootState) => state.event);

  const { id } = useParams();
  const [data, setData] = useState<ProductListItem | EventListItem | null>(
    null,
  );
  const [searchParams] = useSearchParams();
  const isEvent = searchParams.get("isEvent");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (isEvent != null) {
      const eventData = allEvents?.find((i) => i._id === id);
      setData(eventData ?? null);
    } else {
      const productData = allProducts?.find((i) => i._id === id);
      setData(productData ?? null);
    }
  }, [id, allProducts, allEvents, isEvent]);

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      {/* Sticky Header */}
      <Header activeHeading={0} />

      {/* Product Section */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {data ? (
            <div className="bg-white shadow-md rounded-2xl p-6">
              <ProductDetails data={data} />
            </div>
          ) : (
            <div className="flex justify-center items-center py-20">
              <p className="text-gray-500 text-lg">Loading product...</p>
            </div>
          )}
        </div>

        {/* Suggested Products (only for non-events) */}
        {!isEvent && data && (
          <div className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              You may also like
            </h2>
            <SuggestedProduct data={data} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProductDetailsPage;
