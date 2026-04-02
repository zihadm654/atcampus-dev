import Link from "next/link";
import { siteConfig } from "@/lib/config";

const links = [
  {
    group: "Product",
    items: [
      {
        title: "Features",
        href: "#",
      },
      {
        title: "Solution",
        href: "#",
      },
      {
        title: "Partnerships",
        href: "#",
      },
      {
        title: "Mobile App",
        href: "#",
      },
    ],
  },
  {
    group: "Company",
    items: [
      {
        title: "About",
        href: "#",
      },
      {
        title: "Licence",
        href: "#",
      },
      {
        title: "Privacy",
        href: "#",
      },
    ],
  },
];

export function FooterSection() {
  return (
    <footer className="py-8 sm:py-20 lg:pt-32" role="contentinfo">
      <div className="mx-auto max-w-7xl space-y-16 px-6 lg:px-12">
        <div className="grid gap-12 md:grid-cols-5">
          <div className="space-y-6 md:col-span-2 md:space-y-12">
            <Link aria-label="go home" className="block size-fit" href="/">
              <span className="flex h-5 items-center font-semibold text-foreground">
                {siteConfig.name}
              </span>
            </Link>

            <p className="text-balance text-muted-foreground text-sm">
              {siteConfig.description}
            </p>
          </div>

          <div className="col-span-3 grid gap-6 sm:grid-cols-3">
            {links.map((link, index) => (
              <div className="space-y-4 text-sm" key={index}>
                <span className="block font-medium">{link.group}</span>

                <div className="flex flex-wrap gap-4 sm:flex-col">
                  {link.items.map((item, index) => (
                    <Link
                      className="block text-muted-foreground duration-150 hover:text-primary"
                      href={item.href}
                      key={index}
                    >
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            <div className="space-y-4">
              <span className="block font-medium">Community</span>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link
                  aria-label="X/Twitter"
                  className="block text-muted-foreground hover:text-primary"
                  href="#"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg
                    className="size-5"
                    height="1em"
                    viewBox="0 0 24 24"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10.488 14.651L15.25 21h7l-7.858-10.478L20.93 3h-2.65l-5.117 5.886L8.75 3h-7l7.51 10.015L2.32 21h2.65zM16.25 19L5.75 5h2l10.5 14z"
                      fill="currentColor"
                    />
                  </svg>
                </Link>
                <Link
                  aria-label="LinkedIn"
                  className="block text-muted-foreground hover:text-primary"
                  href="#"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg
                    className="size-5"
                    height="1em"
                    viewBox="0 0 24 24"
                    width="1em"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z"
                      fill="currentColor"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div
          aria-hidden
          className="h-px bg-[linear-gradient(90deg,var(--color-foreground)_1px,transparent_1px)] bg-size-[6px_1px] bg-repeat-x opacity-25"
        />
        <div className="flex flex-wrap justify-between gap-4">
          <span className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} {siteConfig.name}, All rights reserved{" "}
          </span>
        </div>
      </div>
    </footer>
  );
}
