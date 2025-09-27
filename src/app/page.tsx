import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Smartphone, UserCheck } from "lucide-react";
import Logo from "@/components/shared/Logo";
import { placeholderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = placeholderImages.find(p => p.id === 'hero-image');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login/beneficiary">Beneficiary Login</Link>
          </Button>
          <Button variant="default" asChild>
            <Link href="/login/officer">Officer Login</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tighter leading-tight">
                Seamless Loan Asset Verification
              </h1>
              <p className="text-lg text-muted-foreground">
                LoanProof empowers beneficiaries to easily submit proof of asset purchase, and enables officers to verify them remotely, ensuring transparency and efficiency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Button size="lg" asChild>
                  <Link href="/login/beneficiary">
                    I'm a Beneficiary <ArrowRight className="ml-2" />
                  </Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/login/officer">
                    I'm an Officer
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-80 w-full rounded-2xl overflow-hidden shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="bg-secondary"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
               <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </div>
        </section>

        <section className="bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">A Simple, Secure Process</h2>
              <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
                Built for ease of use, with powerful features for accountability.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-background/80 backdrop-blur-sm border-2 border-primary/10 hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                    <Smartphone className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold mb-2">Easy Mobile Uploads</h3>
                  <p className="text-muted-foreground">
                    Beneficiaries can upload photos or videos directly from their phone, with automatic geo-tagging and timestamping.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-background/80 backdrop-blur-sm border-2 border-primary/10 hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                    <UserCheck className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold mb-2">Remote Officer Review</h3>
                  <p className="text-muted-foreground">
                    Officers get a powerful dashboard to review submissions, view locations, and check AI-powered validation flags.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-background/80 backdrop-blur-sm border-2 border-primary/10 hover:border-primary/20 transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                   <div className="inline-block p-4 bg-accent/20 rounded-full mb-4">
                    <CheckCircle className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-headline font-semibold mb-2">Transparent Status</h3>
                  <p className="text-muted-foreground">
                    Instant push notifications keep beneficiaries informed about the approval or rejection of their submissions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} LoanProof. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
