import axios from "axios";
import { server } from "../../server";
                                            
import {
  eventCreateRequest,
  eventCreateSuccess,
  eventCreateFail,
  getAllEventsShopRequest,
  getAllEventsShopFailed,
  getAllEventsShopSuccess,
  deleteEventFailed,
  deleteEventRequest,
  deleteEventSuccess,
  getAlleventsFailed,
  getAlleventsRequest,
  getAlleventsSuccess,
} from "../reducers/event.js";
import { getErrorMessage } from "./errorMessage.js";

//create event
export const createEvent =
  (newForm          ) => async (dispatch             ) => {
    try {
      dispatch(eventCreateRequest());

      const config = {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      };
      const { data } = await axios.post(
        `${server}/event/create-event`,
        newForm,
        config,
      );

      dispatch(eventCreateSuccess(data.event));
      console.log(data);
      return data.success;
    } catch (error) {
      dispatch(eventCreateFail(getErrorMessage(error)));
    }
  };

//get all events of a shop
export const getAllEventsShop =
  (id        ) => async (dispatch             ) => {
    try {
      dispatch(getAllEventsShopRequest());

      const { data } = await axios.get(`${server}/event/get-all-events/${id}`);

      dispatch(getAllEventsShopSuccess(data.events));
      console.log(data);
      return data.success;
    } catch (error) {
      dispatch(getAllEventsShopFailed(getErrorMessage(error)));
    }
  };

//delete event
export const deleteEvent = (id        ) => async (dispatch             ) => {
  try {
    dispatch(deleteEventRequest());

    const { data } = await axios.delete(
      `${server}/event/delete-shop-event/${id}`,
      { withCredentials: true },
    );
    console.log();

    dispatch(deleteEventSuccess({ message: data.message, id: data.id }));
  } catch (error) {
    dispatch(deleteEventFailed(getErrorMessage(error)));
  }
};

//get all events
export const getAllEvents = () => async (dispatch             ) => {
  try {
    dispatch(getAlleventsRequest());

    const { data } = await axios.get(`${server}/event/get-all-events`);

    dispatch(getAlleventsSuccess(data.events));
  } catch (error) {
    dispatch(getAlleventsFailed(getErrorMessage(error)));
  }
};
