import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("projects", "routes/projects.tsx"),
  route("projects/:id", "routes/project-detail.tsx"),
  route("studio", "routes/studio.tsx"),
  route("philosophy", "routes/philosophy.tsx"),
  route("services", "routes/services.tsx"),
  route("contact", "routes/contact.tsx"),
  route("journal", "routes/journal.tsx"),
] satisfies RouteConfig;
