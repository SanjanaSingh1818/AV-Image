import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({ to: "/apoorva-verma-image-consultant-delhi-ncr", statusCode: 301 });
  },
});
