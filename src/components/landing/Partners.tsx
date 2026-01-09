import { logos } from "@/data/partnersData";

export function Partners() {
  return (
    <section className="py-12 bg-white lg:py-16 border-y border-border/50 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8 font-medium uppercase tracking-wider">
          We Partner with
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center gap-2 text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              <div
                key={logo.name}
                className="flex items-center justify-center transition-colors"
              >
                <div
                  className="
                      flex items-center justify-center
                      w-24 h-16
                      md:w-40 md:h-40
                    "
                >
                  <img
                    src={logo.imageUrl ? logo.imageUrl : "/placeholder.svg"}
                    alt={logo.name}
                    className="
                      max-w-full max-h-full
                      object-contain
                      hover:opacity-70
                      opacity-100
                      transition-opacity
                    "
                  />
                </div>
              </div>

              {/* <span className="font-semibold text-lg">{logo.name}</span> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
