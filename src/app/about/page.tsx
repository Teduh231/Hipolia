
import { Header } from '@/components/layout/header';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-16 md:py-24">
        <section className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <p className="text-sm font-semibold tracking-widest uppercase text-primary">
              About Us
            </p>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold font-headline mb-6">
            Premium on-demand staffing agency!
          </h1>
          <div className="text-base md:text-lg text-muted-foreground space-y-6">
            <p>
              As committed partners, we pioneer innovative technology solutions
              to drive positive transformation for our clients. We're here to
              help you revolutionize your IT, amplify your business, and
              empower your workforce with confidence.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
