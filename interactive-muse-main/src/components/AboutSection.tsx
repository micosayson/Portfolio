import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Code2, Palette, Video, GraduationCap } from 'lucide-react';
import aboutme from '@/aboutme.png';

const highlights = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Building modern web apps with React, MERN stack, and .NET frameworks',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Creating intuitive, user-centered digital experiences',
  },
  {
    icon: Video,
    title: 'Video Editing',
    description: 'Crafting engaging short-form content for social platforms',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'BS Information Technology at De La Salle University Dasmarinas',
  },
];

export const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-medium mb-2 tracking-wider">GET TO KNOW</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">About Me</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image/Visual */}
            <div className="relative group">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 p-1">
                <div className="w-full h-full rounded-2xl bg-card flex items-center justify-center overflow-hidden">
                  <div className="text-center p-8">
                    <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-6">
                      <img src={aboutme} alt="About me" className="w-full h-full object-cover" />
                    </div>
                    <p className="text-muted-foreground">Carmona, Cavite PH</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-accent/30 rounded-2xl -z-10" />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a graduating <span className="text-foreground font-medium">Bachelor of Science in Information Technology</span> student with solid hands-on experience in web development, e-commerce platforms, and IT support.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Highly proficient in <span className="text-primary">JavaScript, .NET frameworks, front-end technologies, and the MERN stack</span>, with a strong attention to detail and a proven ability to solve problems through efficient, user-focused solutions.
              </p>

              {/* Highlights Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-6">
                {highlights.map((item, index) => (
                  <div
                    key={item.title}
                    className="glass-card p-5 rounded-xl group hover:border-primary/50 transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <item.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-display font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
