import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import EventCard from "../components/Events/EventCard";
import Header from "../components/Layout/Header";
import Loader from "../components/Layout/Loader";
import { getAllEvents } from "../redux/actions/event";

const EventsPage = () => {
  const dispatch = useDispatch();
  const { allEvents, isLoading } = useSelector((state) => state.event);

  useEffect(() => {
    dispatch(getAllEvents());
  }, [dispatch]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <Header activeHeading={4} />
          {allEvents?.length > 0 ? (
            <EventCard active={true} data={allEvents[0]} />
          ) : (
            <h1 className="text-center w-full pb-[110px] text-[20px]">
              No Events found!
            </h1>
          )}
        </div>
      )}
    </>
  );
};

export default EventsPage;
