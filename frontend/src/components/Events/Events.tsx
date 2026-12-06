import EventCard from "./EventCard";
import styles from "../../styles/styles";
import { useSelector } from "react-redux";
import type { RootState } from "../../redux/store";

const Events = () => {
  const { allEvents, isLoading } = useSelector(
    (state: RootState) => state.event,
  );

  return (
    <div>
      {!isLoading && (
        <div className={`${styles.section}`}>
          <div className={`${styles.heading}`}>
            <h1></h1>
          </div>

          <div className="w-full grid">
            {allEvents?.length !== 0 ? (
              <EventCard active={false} data={allEvents && allEvents[0]} />
            ) : (
              <h4>No Events have!</h4>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
