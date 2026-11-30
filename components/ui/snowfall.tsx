"use client";

import Snowfall from "react-snowfall";

export default function SnowfallComponent() {
  return (
    <Snowfall
      color="#b8eeff"
      snowflakeCount={500}
      speed={[1, 4]}
      wind={[-2, 2]}
    />
  );
}
