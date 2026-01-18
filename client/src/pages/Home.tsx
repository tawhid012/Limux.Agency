import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { useProjects, useTestimonials } from "@/hooks/use-data";
import { 
  Monitor, 
  Smartphone, 
  Palette, 
  Search, 
  ArrowRight, 
  CheckCircle2 
} from "lucide-react";

export default function Home() {
  const { data: projects, isLoading: projectsLoading } = useProjects();
  const { data: testimonials } = useTestimonials();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Background Blobs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

        <div className="container-padding max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium mb-8">
              Award Winning Digital Agency
            </span>
            <h1 className="text-5xl sm:text-7xl lg:text-9xl font-bold font-display tracking-tighter leading-[0.9] mb-8">
              WE BUILD <br />
              <span className="text-gradient-primary">DIGITAL DREAMS</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-12 leading-relaxed">
              Limux.agency is a creative powerhouse crafting world-class digital experiences, 
              branding, and strategies for forward-thinking companies.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="#work"
                className="px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
              >
                View Our Work
              </a>
              <a 
                href="#contact"
                className="px-8 py-4 rounded-full border border-white/20 bg-transparent text-white font-bold text-lg hover:bg-white/10 transition-colors w-full sm:w-auto"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-12 border-y border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto container-padding">
          <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-widest">
            Trusted by innovators worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple Text Logos for demo purposes */}
            <span className="text-2xl font-display font-bold">Acme Corp</span>
            <span className="text-2xl font-display font-bold">Globex</span>
            <span className="text-2xl font-display font-bold">Soylent</span>
            <span className="text-2xl font-display font-bold">Initech</span>
            <span className="text-2xl font-display font-bold">Umbrella</span>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-32 relative">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">Our Expertise</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              index={0}
              title="Web Development"
              description="High-performance, scalable web applications built with modern technologies like React and Node.js."
              icon={Monitor}
            />
            <ServiceCard 
              index={1}
              title="UI/UX Design"
              description="User-centric interfaces that are beautiful, intuitive, and designed to convert visitors into customers."
              icon={Smartphone}
            />
            <ServiceCard 
              index={2}
              title="Branding"
              description="Strategic brand identities that tell your story and resonate with your target audience."
              icon={Palette}
            />
            <ServiceCard 
              index={3}
              title="SEO & Marketing"
              description="Data-driven strategies to increase visibility and drive organic traffic to your digital products."
              icon={Search}
            />
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section id="work" className="py-32 bg-secondary/30 relative">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">Selected Work</h2>
              <p className="text-muted-foreground max-w-md">
                A showcase of our best projects. We take pride in delivering excellence across every pixel.
              </p>
            </motion.div>
            
            <a href="#" className="flex items-center gap-2 text-white hover:text-primary transition-colors font-medium group">
              View all projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {projectsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-[4/3] rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects?.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section id="process" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none" />
        <div className="max-w-7xl mx-auto container-padding relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">How We Work</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our proven methodology ensures we deliver on time, on budget, and beyond expectations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discover", desc: "We dive deep into your business goals and user needs." },
              { step: "02", title: "Design", desc: "We craft visual systems that align with your brand identity." },
              { step: "03", title: "Build", desc: "Our engineers bring the designs to life with clean code." },
              { step: "04", title: "Launch", desc: "We deploy, test, and optimize for a successful market entry." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 rounded-3xl border border-white/5 bg-card/50 hover:border-primary/50 transition-colors group"
              >
                <span className="text-6xl font-display font-bold text-white/5 group-hover:text-primary/20 transition-colors absolute top-4 right-6">
                  {item.step}
                </span>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold font-display text-white mb-4">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-32 bg-white text-black">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold font-display mb-8">
                Why choose <br /> Limux Agency?
              </h2>
              <div className="space-y-6">
                {[
                  "Strategy-first approach to design",
                  "Pixel-perfect implementation",
                  "Conversion-focused methodology",
                  "Dedicated support team",
                  "Modern tech stack experts"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-12">
                <a href="#contact" className="px-8 py-4 rounded-full bg-black text-white font-bold hover:bg-black/80 transition-colors">
                  Start Your Project
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-gray-100 overflow-hidden relative">
                {/* Office/Team Abstract Image */}
                <img 
                  src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000" 
                  alt="Team brainstorming" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Stat Card */}
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl max-w-xs border border-gray-100">
                <p className="text-5xl font-bold font-display text-primary mb-2">98%</p>
                <p className="text-gray-600 font-medium">Client satisfaction rate across 100+ delivered projects.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase mb-4 block">Get in touch</span>
              <h2 className="text-5xl md:text-7xl font-bold font-display mb-8 leading-tight">
                Let's build something <br />
                <span className="text-gradient-primary">legendary.</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-12 max-w-md">
                Ready to transform your digital presence? Fill out the form and we'll schedule a discovery call.
              </p>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-white font-bold mb-2">Email Us</h4>
                  <a href="mailto:hello@limux.agency" className="text-muted-foreground hover:text-white transition-colors text-lg">
                    hello@limux.agency
                  </a>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">Call Us</h4>
                  <a href="tel:+1234567890" className="text-muted-foreground hover:text-white transition-colors text-lg">
                    +1 (555) 123-4567
                  </a>
                </div>
              </div>
            </div>

            <div className="relative">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
