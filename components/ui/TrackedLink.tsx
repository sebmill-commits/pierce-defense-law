"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/track";

type Props = ComponentProps<typeof Link> & {
  event?: string;
  location: string;
};

// A Link that records where a signup click came from.
export default function TrackedLink({
  event = "start_ticket_click",
  location,
  onClick,
  ...rest
}: Props) {
  return (
    <Link
      {...rest}
      onClick={(e) => {
        track(event, { location });
        onClick?.(e);
      }}
    />
  );
}
