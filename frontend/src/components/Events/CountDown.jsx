import { useEffect, useState } from "react";

const timeUnits = ["days", "hours", "minutes", "seconds"];

const CountDown = ({ data }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  function calculateTimeLeft() {
    const finishDate = data?.finish_date;
    const difference = finishDate
      ? new Date(finishDate).getTime() - Date.now()
      : 0;
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  }

  const timerComponents = timeUnits
    .map((interval) => {
      const value = timeLeft[interval];
      if (!value) {
        return null;
      }

      return (
        <span key={interval} className="text-[25px] text-[#475ad2]">
          {value} {interval}{" "}
        </span>
      );
    })
    .filter((component) => component !== null);

  return (
    <div>
      {timerComponents.length ? (
        timerComponents
      ) : (
        <span className="text-[red] text-[25px]">Time's up</span>
      )}
    </div>
  );
};

export default CountDown;
