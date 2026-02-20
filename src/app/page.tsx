import Hero from '@/components/sections/Hero';
import Thoughts from '@/components/sections/Thoughts';
import FreelancePlatforms from '@/components/sections/FreelancePlatforms';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Clubs from '@/components/sections/Clubs';
import Contact from '@/components/sections/Contact';
import Education from '@/components/sections/Education';

export default function Home() {
  return (
    /**
     * Full-page snap container.
     * - Takes up the entire viewport height, hidden overflow on parent so
     *   only this wrapper scrolls.
     * - snap-y mandatory → one section per scroll/swipe.
     * - Each child section must have h-screen + snap-start + overflow-hidden.
     */
    <div
      className="h-screen overflow-y-scroll snap-y snap-mandatory no-scrollbar"
      style={{ scrollBehavior: 'smooth' }}
    >
      <section id="home" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Hero />
      </section>

      <section id="thoughts" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Thoughts />
      </section>

      <section id="freelance" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <FreelancePlatforms />
      </section>

      <section id="projects" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Projects />
      </section>

      <section id="experience" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Experience />
      </section>

      <section id="clubs" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Clubs />
      </section>

      <section id="education" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Education />
      </section>

      <section id="contact" className="h-screen w-full snap-start snap-always overflow-hidden relative shrink-0">
        <Contact />
      </section>
    </div>
  );
}
