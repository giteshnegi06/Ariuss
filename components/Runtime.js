"use client";
import { useEffect } from "react";
import { init } from "@/lib/runtime";

export default function Runtime() {
  useEffect(() => { init(); }, []);
  return null;
}
