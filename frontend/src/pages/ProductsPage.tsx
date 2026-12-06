import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import Header from "../components/Layout/Header";
import styles from "../styles/styles";
import ProductCard from "../components/Route/ProductCard/ProductCard";
import type { RootState } from "../redux/store";
import type { ProductListItem } from "../redux/reducers/product";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const { allProducts } = useSelector((state: RootState) => state.product);
  const categoryData = searchParams.get("category");
  const [data, setData] = useState<ProductListItem[]>([]);

  useEffect(() => {
    if (categoryData == null) {
      const sortedProducts =
        allProducts?.slice().sort((a, b) => a.sold_out - b.sold_out) ?? [];
      setData(sortedProducts);
    } else {
      const filteredProducts =
        allProducts?.filter((item) => item.category === categoryData) ?? [];
      setData(filteredProducts);
    }

    // window.scrollTo(0,0);
  }, [allProducts, categoryData]);

  return (
    <div>
      <Header activeHeading={3} />
      <br />
      <br />
      <div className={`${styles.section}`}>
        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap[25px] lg:grid-cols-4 lg:gap-[25px] xl:grid-cols-5 xl:gap-[30px] mb-12">
          {data && data.map((i, index) => <ProductCard key={index} data={i} />)}
        </div>
        {data && data.length == 0 ? (
          <h1 className="text-center w-full pb-[110px] text-[20px]">
            No products found!
          </h1>
        ) : null}
      </div>
    </div>
  );
};

export default ProductsPage;
