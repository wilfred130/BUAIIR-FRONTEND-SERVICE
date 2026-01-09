interface PagePros {
  badge: string;
  title: string;
  description: string;
}

export default function CenteredPageHero(item: PagePros) {
  // return (
  //   <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
  //     <div className="max-w-3xl mx-auto text-center">
  //       <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
  //         {item.badge}
  //       </span>
  //       <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
  //         {item.title}
  //       </h1>
  //       <p className="text-lg text-muted-foreground">{item.description}</p>
  //     </div>
  //   </section>
  // );

  return (
    <section className="container  mx-auto px-4 sm:px-6 lg:px-8 mb-16">
      <div className="max-w-3xl mx-auto text-center">
        <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
          {item.badge}
        </span>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
          {item.title}
        </h1>
        <p className="text-lg text-muted-foreground">{item.description}</p>
      </div>
    </section>
  );
}
