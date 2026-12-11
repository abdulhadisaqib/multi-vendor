import axios from "axios";
import { server } from "../../server";
                                            
import {
  productCreateRequest,
  productCreateSuccess,
  productCreateFail,
  getAllProductsShopRequest,
  getAllProductsShopFailed,
  getAllProductsShopSuccess,
  deleteProductFailed,
  deleteProductRequest,
  deleteProductSuccess,
  getAllProductsRequest,
  getAllProductsSuccess,
  getAllProductsFailed,
} from "../reducers/product.js";
import { getErrorMessage } from "./errorMessage.js";

//create product
export const createProduct =
  (newForm          ) => async (dispatch             ) => {
    try {
      dispatch(productCreateRequest());

      const config = {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      };
      const { data } = await axios.post(
        `${server}/product/create-product`,
        newForm,
        config,
      );

      dispatch(productCreateSuccess(data.product));
      console.log(data);
      return data.success;
    } catch (error) {
      dispatch(productCreateFail(getErrorMessage(error)));
    }
  };

//get all products of a shop
export const getAllProductsShop =
  (id        ) => async (dispatch             ) => {
    try {
      dispatch(getAllProductsShopRequest());

      const { data } = await axios.get(
        `${server}/product/get-all-products-shop/${id}`,
      );

      dispatch(getAllProductsShopSuccess(data.products));
      return data.success;
    } catch (error) {
      dispatch(getAllProductsShopFailed(getErrorMessage(error)));
    }
  };

//delete product of a shop
export const deleteProduct = (id        ) => async (dispatch             ) => {
  try {
    console.log("entered in try");
    dispatch(deleteProductRequest());

    const { data } = await axios.delete(
      `${server}/product/delete-shop-product/${id}`,
      { withCredentials: true },
    );

    console.log(data);
    dispatch(deleteProductSuccess({ message: data.message, id: data.id }));
  } catch (error) {
    console.log("entered in catch");
    console.log(error);
    dispatch(deleteProductFailed(getErrorMessage(error)));
  }
};

// get all products
export const getAllProducts = () => async (dispatch             ) => {
  try {
    dispatch(getAllProductsRequest());

    const { data } = await axios.get(`${server}/product/get-all-products`);
    dispatch(getAllProductsSuccess(data.products));
  } catch (error) {
    dispatch(getAllProductsFailed(getErrorMessage(error)));
  }
};
