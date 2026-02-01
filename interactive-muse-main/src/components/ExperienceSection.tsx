import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Briefcase, Calendar, ExternalLink } from 'lucide-react';

const experiences = [
  {
    title: 'Front End Developer',
    period: 'Aug 2024 - May 2025',
    description: 'Developed a custom e-commerce website for Payaba Café & Flower Boutique to improve their online presence and sales.',
    highlights: [
      'Created intuitive platform for browsing floral and café products',
      'Implemented order customization features',
      'Added pottery session scheduling functionality',
    ],
    link: 'https://l1nq.com/v9zDi',
  },
  {
    title: 'UI/UX Designer',
    period: 'July 2025 - Dec 2025',
    description: 'Creating intuitive, user-centered digital experiences by combining visual design with usability.',
    highlights: [
      'Transformed user needs into clean, engaging interfaces',
      'Enhanced usability and accessibility',
      'Delivered visually appealing and functional products',
    ],
  },
  {
    title: 'Short Form Video Editor',
    period: 'Oct 2025 - Dec 2025',
    description: 'Specializing in creating engaging, high-impact videos for TikTok, Instagram Reels, and YouTube Shorts.',
    highlights: [
      'Mastered CapCut and Adobe Premiere Pro',
      'Focused on storytelling, pacing, and visual appeal',
      'Created scroll-stopping content with sharp cuts and trending effects',
    ],
  },
];

export const ExperienceSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-32 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wider">WHAT I'VE DONE</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Experience</h2>
          </div>

          {/* Timeline */}
          <div className="max-w-4xl mx-auto relative">
            {/* Centered vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-primary via-accent to-primary" />

            {experiences.map((exp) => (
              <div key={exp.title} className="relative mb-12 md:mb-16">
                {/* Timeline dot centered */}
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary glow" />

                <div className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all duration-300 group mx-auto max-w-3xl text-center">
                  <div className="flex items-center gap-2 mb-3 text-primary justify-center">
                    <Calendar size={16} />
                    <span className="text-sm font-medium">{exp.period}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-2 flex items-center gap-2 justify-center">
                    <Briefcase className="w-5 h-5 text-primary md:hidden" />
                    {exp.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 mx-auto max-w-xl">{exp.description}</p>

                  <ul className="space-y-2 text-sm text-muted-foreground flex flex-col items-center">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.link && (
                    <div className="mt-4">
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline"
                      >
                        View Project <ExternalLink size={16} />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
