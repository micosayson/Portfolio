import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import payabaImg from '@/payaba.png';
import payabaLanding from '@/payabalanding.png';
import uiImg from '@/ui.png';
import uxImg from '@/ux.png';

const projects = [
  {
    title: 'Payaba Café & Flower Boutique',
    description: 'A custom e-commerce platform enabling customers to browse products, customize orders, and schedule pottery sessions.',
    tags: ['E-commerce', 'Web Development', 'Full Stack'],
    link: 'https://kurt-capstone-prx1.vercel.app/?fbclid=IwY2xjawIheohleHRuA2FlbQIxMAABHTzlSTt2gBZM6ZdU9EzpTqTR35mg_OAe_TGQaau0f5TzSpdZgR-wOS6kHA_aem_k_U8t6sH6jlYKZ3DBe7wTA',
    image: null,
    featured: true,
  },
  {
    title: 'MERN Stack Applications',
    description: 'Various web applications built using MongoDB, Express.js, React, and Node.js stack.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/micosayson',
    featured: false,
  },
  {
    title: 'UI/UX Design Projects',
    description: 'User-centered digital experiences focusing on usability, accessibility, and visual appeal.',
    tags: ['Figma', 'UI Design', 'User Research'],
    images: [uiImg, uxImg],
    featured: false,
  },
];

export const ProjectsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="projects" className="py-32 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wider">MY WORK</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Featured Projects</h2>
          </div>

          {/* Featured Project */}
          {projects.filter(p => p.featured).map((project) => (
            <div
              key={project.title}
              className="glass-card rounded-2xl overflow-hidden mb-12 group"
            >
              <div className="grid lg:grid-cols-2">
                {/* Project Image/Visual */}
                <div className="aspect-video lg:aspect-auto bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center p-6">
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                    <img
                      src={payabaImg}
                      alt="Payaba project"
                      className="object-cover w-full h-full rounded-none lg:rounded-l-2xl transition-transform duration-500 group-hover:scale-105"
                    />
                    <img
                      src={payabaLanding}
                      alt="Payaba landing"
                      className="absolute inset-0 object-cover w-full h-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <div className="absolute bottom-4 left-4 bg-background/70 px-3 py-1 rounded-md text-sm text-muted-foreground">
                      Featured Project
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl font-bold mb-4">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex gap-4">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
                      >
                        View Live <ExternalLink size={18} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:border-primary transition-colors"
                      >
                        <Github size={18} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.filter(p => !p.featured).map((project, index) => (
              <div
                key={project.title}
                className="glass-card p-6 rounded-xl group hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.images ? (
                  <div className="flex gap-3 mb-4">
                    {project.images.map((img: string, i: number) => (
                      <img
                        key={i}
                        src={img}
                        alt={`${project.title} ${i + 1}`}
                        className="w-32 h-20 object-cover rounded-md"
                      />
                    ))}
                  </div>
                ) : null}

                <h3 className="font-display text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex gap-4">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      View <ArrowRight size={16} />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      GitHub <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* View More */}
          <div className="text-center mt-12">
            <a
              href="https://github.com/micosayson"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              View more on GitHub <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
