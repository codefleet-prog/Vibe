"use client";

import { useEffect } from "react";
import { startHomeMotion } from "./motion";

/** Starts the homepage's scroll engine once the page is on screen. Renders nothing. */
export default function HomeMotion() {
  useEffect(() => startHomeMotion(), []);
  return null;
}
