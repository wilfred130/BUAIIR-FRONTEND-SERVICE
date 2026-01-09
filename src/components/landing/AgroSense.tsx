import {
  Apple,
  Camera,
  CheckCircle,
  FileText,
  Globe,
  Languages,
  Leaf,
  ScanLine,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import splash from "@/assets/splash (1).png";

export function AgroSense() {
  return (
    <div
      id="demo-video"
      className="mt-16 mb-16 bg-white lg:mt-20 animate-fade-up delay-400"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden">
          {/* App Showcase Content */}
          <div className="">
            {/* Section 1: App Introduction */}
            <div className="p-6 lg:p-10 xl:p-16">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Left - App Info */}
                <div className="space-y-6">
                  <h3 className="text-2xl lg:text-3xl xl:text-4xl font-display font-bold text-foreground">
                    AgroSense
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Instantly diagnose crop diseases using advanced AI. Supports{" "}
                    <span className="text-primary font-semibold">5+ crops</span>{" "}
                    with real-time diagnosis and actionable recommendations in
                    your native language. Just scan, upload and analyse
                  </p>

                  {/* Key Features */}
                  <div className="grid grid-cols-2 gap-3 xl:gap-6">
                    <div className="flex items-center gap-2 p-3 bg-background rounded-lg border border-border">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <ScanLine className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        Multi-Crop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        5+ crop types
                      </p>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-background rounded-lg border border-border">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Languages className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        Multi-Lingo
                      </p>
                      <p className="text-xs text-muted-foreground">
                        10+ languages
                      </p>
                    </div>
                  </div>

                  {/* Download Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href="https://play.google.com/store"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 xl:px-6 xl:py-4 bg-foreground text-background rounded-xl hover:opacity-90 transition-opacity font-medium text-sm xl:text-base"
                    >
                      <Smartphone className="w-5 h-5" />
                      <div className="text-left">
                        <p className="text-[10px] opacity-80">GET IT ON</p>
                        <p className="text-sm font-semibold -mt-0.5">
                          Google Play
                        </p>
                      </div>
                    </a>
                    <a
                      href="https://apps.apple.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 xl:px-6 xl:py-4 bg-foreground text-background rounded-xl hover:opacity-90 transition-opacity font-medium text-sm xl:text-base"
                    >
                      <Apple className="w-5 h-5" />
                      <div className="text-left">
                        <p className="text-[10px] opacity-80">
                          Download on the
                        </p>
                        <p className="text-sm font-semibold -mt-0.5">
                          App Store
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Right - Phone Mockup */}
                <div className="relative flex justify-center">
                  <div className="relative">
                    {/* Phone Frame */}
                    <div className="w-56 lg:w-64 xl:w-80 bg-foreground rounded-[2.5rem] p-2">
                      <div className="bg-background rounded-[2rem] overflow-hidden">
                        <img
                          src={splash}
                          alt="AgroSense splash screen"
                          className="w-full aspect-[9/19] object-cover"
                        />
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full blur-2xl" />
                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/15 rounded-full blur-2xl" />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 3: Impact & Results */}
            <div className="px-6 lg:px-10 xl:px-16 py-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h4 className="text-xl lg:text-2xl xl:text-3xl font-display font-bold text-foreground">
                    Transform Your Harvest with AI
                  </h4>
                  <p className="text-muted-foreground">
                    Farmers using AgroSense report significant improvements in
                    crop health and yield. Early detection means early action,
                    saving your harvest and your income.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">
                        Up to{" "}
                        <span className="font-bold text-primary">
                          40% increase
                        </span>{" "}
                        in crop yield
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">
                        Reduce crop loss by{" "}
                        <span className="font-bold text-primary">60%</span> with
                        early detection
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">
                        Save{" "}
                        <span className="font-bold text-primary">$500+</span>{" "}
                        per season on pesticides
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 xl:p-8 bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-2xl border border-emerald-200">
                    <TrendingUp className="w-8 h-8 text-emerald-700 mb-3" />
                    <p className="text-3xl xl:text-4xl font-bold text-foreground">
                      40%
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Yield Improvement
                    </p>
                  </div>
                  <div className="p-5 xl:p-8 bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-2xl border border-emerald-200">
                    <Users className="w-8 h-8 text-emerald-700 mb-3" />
                    <p className="text-3xl xl:text-4xl font-bold text-foreground">
                      2M+
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Active Farmers
                    </p>
                  </div>
                  <div className="p-5 xl:p-8 bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-2xl border border-emerald-200">
                    <Globe className="w-8 h-8 text-emerald-700 mb-3" />
                    <p className="text-3xl xl:text-4xl font-bold text-foreground">
                      45+
                    </p>
                    <p className="text-sm text-muted-foreground">Countries</p>
                  </div>
                  <div className="p-5 xl:p-8 bg-gradient-to-br from-emerald-200 to-emerald-100 rounded-2xl border border-emerald-200">
                    <Leaf className="w-8 h-8 text-emerald-700 mb-3" />
                    <p className="text-3xl xl:text-4xl font-bold text-foreground">
                      10M+
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Scans Completed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 4: Global Reach */}
            <div className="px-6 lg:px-10 xl:px-16 py-8  bg-background/50">
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-3">
                  <Globe className="w-4 h-4" />
                  Empowering Farmers Across the Globe
                </div>
                {/* <h4 className="text-lg font-display font-bold text-foreground">
                  Empowering Farmers Across the Globe
                </h4> */}
              </div>
              <div className="flex flex-wrap justify-center gap-3 mb-6">
                {[
                  "🇮🇳 India",
                  "🇳🇬 Nigeria",
                  "🇰🇪 Kenya",
                  "🇧🇷 Brazil",
                  "🇮🇩 Indonesia",
                  "🇻🇳 Vietnam",
                  "🇵🇭 Philippines",
                  "🇹🇿 Tanzania",
                  "🇬🇭 Ghana",
                  "🇪🇹 Ethiopia",
                ].map((country) => (
                  <span
                    key={country}
                    className="px-3 py-1.5 bg-gradient-to-br from-emerald-200 to-emerald-100  text-foreground rounded-full border border-border text-sm"
                  >
                    {country}
                  </span>
                ))}
                <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  +35 more countries
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
