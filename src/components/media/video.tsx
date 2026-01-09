import React from "react";

export default function OverviewVideoCard() {
  return (
    <div className="mt-16 lg:mt-20 animate-fade-up delay-400">
      <div className="relative max-w-5xl mx-auto">
        <div className="bg-card rounded-2xl border border-border shadow-xl overflow-hidden">
          {/* Top Bar */}
          <div className="bg-muted/50 px-4 py-3 border-b border-border flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
              <div className="w-3 h-3 rounded-full bg-green-400/60" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1 bg-background rounded-md text-xs text-muted-foreground">
                buaiirlab.ai/overview
              </div>
            </div>
          </div>

          {/* Video Frame */}
          <div className="aspect-[16/9] bg-black flex items-center justify-center">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/FgZ-8NFSysA"
              title="BUAIIR Laboratory Overview"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
