import axios from "axios";
import { server } from "../../server";
                                            
import {
  LoadUserRequest,
  LoadUserSuccess,
  LoadUserFail,
} from "../reducers/user";

import {
  LoadSellerRequest,
  LoadSellerSuccess,
  LoadSellerFail,
} from "../reducers/seller";

//loaduser
export const loadUser = () => async (dispatch             ) => {
  try {
    dispatch(LoadUserRequest());
    const { data } = await axios.get(`${server}/user/getuser`, {
      withCredentials: true,
    });
    dispatch(LoadUserSuccess(data.user));
  } catch (e) {
    if (e instanceof Error) dispatch(LoadUserFail(e.message));
  }
};

// load seller
export const loadSeller = () => async (dispatch) => {
  try {
    dispatch(LoadSellerRequest());
    const { data } = await axios.get(`${server}/shop/getshop`, {
      withCredentials: true,
    });
    dispatch(LoadSellerSuccess(data.seller));
  } catch (e) {
    dispatch(LoadSellerFail(String(e?.message ?? e)));
  }
};
