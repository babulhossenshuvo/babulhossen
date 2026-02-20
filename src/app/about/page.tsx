import PageHeader from '@/components/common/PageHeader';
import About from '@/components/sections/About';

export default function AboutPage() {
    return (
        <div className="flex flex-col">
            <PageHeader
                title="About Me"
                subtitle="Learn more about my journey, skills, and what drives me to create exceptional digital solutions"
                breadcrumbs={[
                    { name: 'Home', href: '/' },
                    { name: 'About', href: '/about' }
                ]}
                backgroundImage="/Babul Hossen Shuvo 26.jpg"
                backgroundVideo="/thought.mp4"
            />
            <About />
        </div>
    );
}
