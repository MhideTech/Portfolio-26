import { useEffect, useState } from "react";

function Time() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const hours = time.getHours().toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const showColon = time.getSeconds() % 2 === 0;

  return (
    <p
      className="measured hidden md:inline-flex items-center text-muted whitespace-nowrap"
      aria-label={`Local time ${hours}:${minutes}`}
    >
      <span>{hours}</span>
      <span
        aria-hidden="true"
        style={{
          opacity: showColon ? 1 : 0.35,
          transition: "opacity var(--dur-short) var(--ease-out)",
        }}
      >
        :
      </span>
      <span>{minutes}</span>
    </p>
  );
}

export default Time;
