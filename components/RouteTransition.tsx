import { ViewTransition } from "react";

export default function RouteTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter="cosmic-route-enter"
      exit="cosmic-route-exit"
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
