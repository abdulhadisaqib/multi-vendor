import { useSelector } from "react-redux";
import EventCard from "../components/Events/EventCard";
import Header from "../components/Layout/Header";
import Loader from "../components/Layout/Loader";
import type { RootState } from "../redux/store";

const EventsPage = () => {
  const { allEvents, isLoading } = useSelector(
    (state: RootState) => state.event,
  );

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div>
          <Header activeHeading={4} />
          {allEvents.length !== 0 ? (
            <EventCard active={true} data={allEvents && allEvents[0]} />
          ) : (
            <div className="flex w-full h-screen justify-center items-center">
              <h4>No Events have!</h4>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default EventsPage;
