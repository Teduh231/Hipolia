
'use client';

import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Wifi, Clock, Briefcase, Settings2, FolderKanban, Linkedin, Instagram, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import React from 'react';

const services = [
  {
    icon: <Wifi className="w-8 h-8 text-secondary" />,
    title: 'Remote Hiring',
    description: 'Ideal for companies without geographic limitations.',
  },
  {
    icon: <Clock className="w-8 h-8 text-secondary" />,
    title: 'Contract Staffing',
    description: 'Ideal for short-term or project-based staffing needs.',
  },
  {
    icon: <Briefcase className="w-8 h-8 text-secondary" />,
    title: 'Permanent Hiring',
    description: 'Ideal for ongoing staffing needs with consistent workload.',
  },
  {
    icon: <Settings2 className="w-8 h-8 text-secondary" />,
    title: 'Managed Solution',
    description: 'Ideal for specialized expertise or cost savings.',
  },
];

const clients = [
    {
        src: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753701268/s-quantum-logo-removebg-preview_sojidp.png',
        alt: 'S-Quantum Engine Logo',
        width: 300,
        height: 100,
    },
    {
        src: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753701715/agit-logo-removebg-preview_ofxluy.png',
        alt: 'Agit Logo',
        width: 200,
        height: 100,
    },
  {
      src: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753699149/archipelago-image-removebg-preview_feyg2d.png',
      alt: 'Archipelago Logo',
      width: 200,
      height: 100,
    },
    {
      src: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753700839/yo-1-removebg-preview_cqwjtm.png',
      alt: 'Prodia Logo',
      width: 200,
      height: 100
    },
    {
      src: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753700971/yo-2-removebg-preview_adelml.png',
      alt: 'Bank BRI Logo',
      width: 300,
      height: 100
    },
    {
      src: 'https://res.cloudinary.com/dxxtngqrt/image/upload/v1753701144/Logo-Hukumonline-300x152_l1gtwp.png',
      alt: 'Hukum Online Logo',
      width: 200,
      height: 100
    }
]

const workflowSteps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Discovering talent needs and rates for your project',
  },
  {
    number: '02',
    title: 'Assessment Expert',
    description: 'Careful selection of project experts.',
  },
  {
    number: '03',
    title: 'Screening & Interview',
    description: 'Finding best talent for the project',
  },
  {
    number: '04',
    title: 'Offering & Placement',
    description: 'Developing fair contract for all parties.',
  },
  {
    number: '05',
    title: 'Project Kickoff',
    description: 'Day-1 of the project.',
  },
  {
    number: '06',
    title: 'Monitoring',
    description: 'Consistent talent monitoring.',
  },
];

export default function Home() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true })
  )

  return (
    <div className="relative flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 flex-col">
        <section
          id="home"
          className="relative flex items-center justify-center w-full min-h-screen bg-cover bg-center"
        >
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753694854/Gemini_Generated_Image_n4ublvn4ublvn4ub_pqn6od.png"
            alt="Hero background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 text-center text-white p-4">
            <h1 className="text-4xl md:text-7xl font-bold font-headline mb-6">
              Empowering
              <br />
              Your Business
              <br />
              With Top Talent
            </h1>
            <p className="text-base md:text-xl max-w-2xl mx-auto mb-8">
              We're dedicated to empowering your business with the best talent
              in the industry
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-white/20 border-white/30 backdrop-blur-sm text-white hover:bg-white/30 hover:text-white"
              >
                <Link href="https://api.whatsapp.com/send?phone=6282117906794">Apply for jobs</Link>
              </Button>
              <Button
                size="lg"
                className="w-full sm:w-auto"
                variant="default"
              >
                <Link href="https://api.whatsapp.com/send?phone=6282117906794">Looking for candidates</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="about" className="relative flex items-center justify-center text-primary-foreground min-h-screen">
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753768774/Gemini_Generated_Image_t4khwdt4khwdt4kh_tcnux4.png"
            alt="About Us background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/80"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-sm font-semibold tracking-widest uppercase text-primary">
                  About Us
                </p>
                <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary">
                  Premium on-demand staffing agency!
                </h2>
                <div className="text-base text-foreground/80 space-y-6">
                  <p>
                    As committed partners, we pioneer innovative technology solutions to drive positive transformation for our clients. We're here to help you revolutionize your IT, amplify your business, and empower your workforce with confidence.
                  </p>
                </div>
              </div>
              <div className="relative h-80 md:h-96 rounded-lg overflow-hidden">
                <Image
                  src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753696528/random-_1_nutwxz.png"
                  alt="Team meeting in an office"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="portfolio" className="relative flex items-center justify-center text-primary-foreground min-h-screen">
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753417553/Gemini_Generated_Image_8j7nx78j7nx78j7n_sgfda6.png"
            alt="Portfolio background"
            fill
            className="object-cover z-0"
          />
          <div className="absolute inset-0 bg-background/80 z-0"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
               <div className="flex items-center justify-center gap-2 mb-4">
                <FolderKanban className="w-6 h-6 text-secondary" />
                <p className="text-sm font-semibold tracking-widest uppercase text-secondary">
                  Portfolios
                </p>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold font-headline mb-6 text-primary">
                Our Satisfied Clients
              </h2>
              <p className="text-base text-foreground/80 max-w-3xl mx-auto mb-12">
                In today's dynamic business landscape, success requires more than just hard work and ideas. That's why we partner with our clients, offering a holistic set of capabilities and extensive experience in advanced technologies.
              </p>
                <Carousel
                    plugins={[plugin.current]}
                    opts={{
                    align: 'center',
                    loop: true,
                    }}
                    className="w-full"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                >
                    <CarouselContent>
                    {clients.map((client, index) => (
                        <CarouselItem key={index} className="flex justify-center items-center md:basis-1/3 lg:basis-1/3">
                          <Card className="bg-white/20 backdrop-blur-md border-white/20 p-6 rounded-lg flex justify-center items-center h-40 w-60">
                            <Image src={client.src} alt={client.alt} width={client.width} height={client.height} className="object-contain" />
                          </Card>
                        </CarouselItem>
                    ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
          </div>
        </section>
        
        <section id="services" className="relative flex items-center justify-center text-primary-foreground min-h-screen">
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753705740/Gemini_Generated_Image_xeb04uxeb04uxeb0_oj9epa.png"
            alt="Services background"
            fill
            className="object-cover z-0"
          />
          <div className="absolute inset-0 bg-background/80 z-0"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-sm font-semibold tracking-widest uppercase text-secondary">
                  Our Services
                </p>
                <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary">
                  Services We Can Help You With!
                </h2>
                <p className="text-base text-foreground/80">
                  Our premier on-demand staffing agency offers customized
                  remote, contract, or permanent hiring services to find
                  exceptional talent anytime, anywhere!
                </p>
                <p className="text-base text-foreground/80">
                  Contact us today to learn more about our managed services.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {services.map((service, index) => (
                  <Card
                    key={index}
                    className="bg-white/10 backdrop-blur-md border-white/20 text-center p-6 rounded-lg transition-all duration-300 hover:bg-white/20 hover:-translate-y-1"
                  >
                    <CardHeader className="items-center justify-center mb-4 p-0">
                      {service.icon}
                    </CardHeader>
                    <CardContent className="p-0">
                      <CardTitle className="text-xl font-bold mb-2 text-primary">
                        {service.title}
                      </CardTitle>
                      <p className="text-foreground/80 text-sm">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="relative flex items-center justify-center min-h-screen">
          <Image
            src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753707335/Gemini_Generated_Image_va6lwva6lwva6lwv_xj8x1m.png"
            alt="Workflow background"
            fill
            className="object-cover z-0"
          />
          <div className="absolute inset-0 bg-background/80 z-0"></div>
          <div className="container mx-auto px-4 relative z-10 py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="flex flex-col items-center gap-4">
                  {workflowSteps.map(step => (
                    <Card key={step.number} className="bg-white/10 backdrop-blur-md border-white/20 w-full text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1 p-2">
                      <CardHeader className="flex flex-row items-center gap-4 p-2">
                        <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full border-2 border-primary text-primary font-bold text-xl">
                          {step.number}
                        </div>
                        <div>
                            <CardTitle className="text-lg font-bold font-headline">
                            {step.title}
                            </CardTitle>
                             <p className="text-muted-foreground text-sm">
                                {step.description}
                            </p>
                        </div>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold tracking-widest uppercase text-primary mb-2">
                    OUR PROCESS
                  </p>
                  <h2 className="text-3xl md:text-5xl font-bold font-headline mb-4">
                    We Follow These Flawless Process!
                  </h2>
                  <p className="text-base text-muted-foreground max-w-3xl">
                    We take great satisfaction in offering outstanding service and
                    assisting our clients in reaching their objectives. Please
                    contact our team if you have any inquiries or worries. We
                    want your interaction with us to be as easy and pleasurable
                    as possible.
                  </p>
                </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-primary text-primary-foreground border-t">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1">
              <Link href="/" className="flex items-center space-x-2">
                <Image
                  src="https://res.cloudinary.com/dxxtngqrt/image/upload/v1753695972/hitopia-logo-removebg-preview_lewtbb.png"
                  alt="Hitopia Logo"
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
                <span className="font-bold font-headline text-lg text-primary-foreground">
                  Hitopia
                </span>
              </Link>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">Indonesia</h3>
              <address className="not-italic text-primary-foreground/80">
                <p>Summarecon Bandung</p>
                <p>Jl. Magna Timur No.106 Bandung 40296</p>
                <p>business@hitopia.id</p>
                <p>+62 82117906794</p>
              </address>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">Our Services</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Apply for jobs</Link></li>
                <li><Link href="#" className="text-primary-foreground/80 hover:text-primary-foreground">Looking for candidates</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4 text-primary-foreground">Follow Us</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground"><Linkedin size={16} /> LinkedIn</Link></li>
                <li><Link href="#" className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground"><Instagram size={16} /> Instagram</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-6 text-center text-sm text-primary-foreground/60">
            <p>Copyright © {new Date().getFullYear()} HITOPIA. All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
