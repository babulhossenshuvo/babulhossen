import PageHeader from '@/components/common/PageHeader';
import Experience from '@/components/sections/Experience';

export default function ExperiencePage() {
    return (
        <div className="flex flex-col">
            <PageHeader
                title="Work Experience"
                subtitle="A journey through my professional career and achievements"
                breadcrumbs={[
                    { name: 'Home', href: '/' },
                    { name: 'Experience', href: '/experience' }
                ]}
                backgroundImage="/Babul Hossen Shuvo 31.jpg"
            />
            <Experience />
        </div>
    );
}
