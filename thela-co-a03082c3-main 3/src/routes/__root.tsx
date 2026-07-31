import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteDock, SocialRail, ChatButton } from "@/components/site-dock";
import { DiyaCursor } from "@/components/diya-cursor";
import { Toaster } from "@/components/ui/sonner";


function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-copper">404</h1>
        <h2 className="mt-4 font-display text-xl uppercase">This page wandered off</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-sm bg-[image:var(--gradient-ember)] px-6 py-3 text-xs tracking-[0.22em] text-primary-foreground uppercase"
          >
            Back home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl uppercase">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-sm bg-[image:var(--gradient-ember)] px-6 py-3 text-xs tracking-[0.22em] text-primary-foreground uppercase"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-sm border border-copper/60 px-6 py-3 text-xs tracking-[0.22em] text-brass uppercase"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Thela & Co. — Flavours That Tell Stories" },
      {
        name: "description",
        content:
          "Authentic Indian street food and Maharashtrian heritage recipes served by lantern light. Reserve your table at Thela & Co. in Pune.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Thela & Co. — Flavours That Tell Stories" },
      { name: "twitter:title", content: "Thela & Co. — Flavours That Tell Stories" },
      { property: "og:description", content: "Authentic Indian street food and Maharashtrian heritage recipes served by lantern light. Reserve your table at Thela & Co. in Pune." },
      { name: "twitter:description", content: "Authentic Indian street food and Maharashtrian heritage recipes served by lantern light. Reserve your table at Thela & Co. in Pune." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/62e0e31a-0ae3-46c9-b28b-d0a7f115f2bf/id-preview-6b9ef4f5--9a85ca2b-2929-4b06-ac30-7930c9561556.lovable.app-1785483425929.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/62e0e31a-0ae3-46c9-b28b-d0a7f115f2bf/id-preview-6b9ef4f5--9a85ca2b-2929-4b06-ac30-7930c9561556.lovable.app-1785483425929.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700&family=Karla:wght@300;400;500&display=swap",
      },

      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <DiyaCursor />
      <SiteHeader />
      <main className="min-h-dvh">
        {/* Required: nested routes render here. */}
        <Outlet />
      </main>
      <SiteFooter />
      <SocialRail />
      <ChatButton />
      <SiteDock />
      <Toaster />
    </QueryClientProvider>
  );
}

