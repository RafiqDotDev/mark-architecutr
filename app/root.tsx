import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@300;400;500;600;700&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="antialiased selection:bg-[#181818] selection:text-[#f4f1eb] bg-[#f4f1eb] text-[#181818]">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#f4f1eb] text-[#181818]">
      <span className="text-xs uppercase tracking-widest text-[#c65d47] font-semibold mb-2">Error</span>
      <h1 className="font-['EB_Garamond'] text-5xl mb-4">{message}</h1>
      <p className="text-[#5f5a52] font-['Manrope'] mb-8 max-w-md text-center">{details}</p>
      <a
        href="/"
        className="px-6 py-3 border border-[#181818] text-xs uppercase tracking-widest font-semibold hover:bg-[#181818] hover:text-[#f4f1eb] transition-colors"
      >
        Return to Home
      </a>
      {stack && (
        <pre className="w-full max-w-2xl mt-8 p-4 bg-[#ebe8e2] text-xs overflow-x-auto text-[#181818]">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
