const Footer = () => {
  return (
    <footer id="kontakt" className="bg-background border-t border-border py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-foreground text-lg font-medium tracking-wider mb-4">
            <span className="font-semibold">Vintaro</span> Eiendom
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Molde, Sandefjord, Flekkefjord<br />
            Norge
          </p>
        </div>

        <div>
          <h4 className="text-foreground text-sm font-medium mb-4 tracking-wide uppercase">Lenker</h4>
          <ul className="space-y-2">
            {[
              { label: "Om oss", href: "/om-oss" },
              { label: "Byutvikling", href: "/byutvikling" },
              { label: "Nyheter", href: "/nyheter" },
              { label: "Kontakt", href: "/kontakt" },
            ].map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-foreground text-sm font-medium mb-4 tracking-wide uppercase">Kontakt</h4>
          <p className="text-muted-foreground text-sm leading-relaxed">
            post@vintaroeiendom.no<br />
            +47 47 51 45 51
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-xs">
          © 2025 Vintaro Eiendom. Alle rettigheter reservert.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-muted-foreground text-xs hover:text-foreground transition-colors">
            Personvern
          </a>
          <a href="#" className="text-muted-foreground text-xs hover:text-foreground transition-colors">
            Cookies
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
