"use client";

import { useEffect, useState } from "react";

export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the year must be read on the client, not frozen at build time
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span>{year ?? ""}</span>;
}
