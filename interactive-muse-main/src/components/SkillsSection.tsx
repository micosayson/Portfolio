import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const skillSections = [
  {
    title: 'Full-stack Web Development',
    description:
      'Build and ship responsive web apps with MERN and ASP.NET (Web Forms, MVC, Core).',
    badges: ['JavaScript', 'React', 'Node.js', 'ASP.NET'],
  },
  {
    title: 'Programming Languages',
    description: 'Work in C#, JavaScript, PHP, Python, and HTML.',
    badges: ['.NET C#', 'JavaScript', 'PHP', 'Python'],
  },
  {
    title: 'Databases',
    description: 'Model and manage data with MongoDB and MySQL.',
    badges: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Mobile Development',
    description: 'Prototype mobile experiences with Flutter and Android Studio.',
    badges: ['Flutter', 'Android'],
  },
  {
    title: 'UI/UX & Design',
    description: 'Design interfaces and graphics in Figma, Canva, Photoshop, and Illustrator.',
    badges: ['Figma', 'Canva', 'Photoshop', 'Illustrator'],
  },
  {
    title: 'Video Editing',
    description: 'Edit and finish content in Vegas Pro and CapCut.',
    badges: ['Vegas Pro', 'CapCut'],
  },
];

export const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const logoMap: Record<string, string> = {
    'JavaScript': '🟨',
    'React': '⚛️',
    'Node.js': '🟩',
    'ASP.NET': '🔷',
    '.NET C#': '#️⃣',
    'PHP': '🐘',
    'Python': '🐍',
    'MongoDB': '🍃',
    'MySQL': '🐬',
    'Flutter': '🦋',
    'Android': '🤖',
    'Figma': '🎨',
    'Canva': '🎛️',
    'Photoshop': '🅿️',
    'Illustrator': '✏️',
    'Vegas Pro': '🎬',
    'CapCut': '🎞️',
  };

  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6" ref={ref}>
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold">Technical skills</h2>
          </div>

          <div className="space-y-8 text-center">
            {skillSections.map((section) => (
              <div key={section.title} className="">
                <h3 className="text-lg font-semibold mb-1">{section.title}</h3>
                <p className="text-muted-foreground mb-4 mx-auto max-w-2xl">{section.description}</p>

                <div className="flex flex-wrap gap-3 justify-center">
                  {section.badges.map((badge) => (
                    <div
                      key={badge}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-muted/5 text-sm font-medium text-muted-foreground"
                    >
                      <span className="w-5 h-5 flex items-center justify-center text-sm">
                        {logoMap[badge] ?? badge.slice(0,2)}
                      </span>
                      <span>{badge}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
