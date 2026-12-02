import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { footerContent } from "@/content/footer";
import { siteContent } from "@/content/site";
import { Logo } from "./logo";

const linkClass =
  "rounded-control text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteFooter() {
  const { tagline, navLabel, socialLabel, columns, social, copyright } = footerContent;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface-alt">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="max-w-xs">
            <Logo label={siteContent.logoLabel} />
            <p className="mt-4 text-sm text-muted">{tagline}</p>
          </div>

          <nav
            aria-label={navLabel}
            className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-2"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <Heading level={2} size="sm">
                  {column.title}
                </Heading>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">{copyright(year)}</p>
          <ul aria-label={socialLabel} className="flex gap-2">
            {social.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="inline-flex size-11 items-center justify-center rounded-control text-muted transition-colors hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Icon aria-hidden="true" className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
