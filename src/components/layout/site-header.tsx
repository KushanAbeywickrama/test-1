import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { headerContent, siteContent } from "@/content/site";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const { links, signIn, startTrial } = headerContent;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo label={siteContent.logoLabel} />

        <nav aria-label={siteContent.primaryNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Button href={link.href} variant="ghost" size="sm" className="font-medium">
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href={signIn.href} variant="ghost" size="sm">
            {signIn.label}
          </Button>
          <Button href={startTrial.href} size="sm">
            {startTrial.label}
          </Button>
        </div>

        <MobileNav
          links={links}
          signIn={signIn}
          startTrial={startTrial}
          navLabel={siteContent.mobileNavLabel}
          openLabel={siteContent.openMenuLabel}
          closeLabel={siteContent.closeMenuLabel}
        />
      </Container>
    </header>
  );
}
