import PageHeader from '@/components/common/PageHeader';
import Contact from '@/components/sections/Contact';

export default function ContactPage() {
    return (
        <div className="flex flex-col">
            <PageHeader
                title="Get In Touch"
                subtitle="Let's discuss your project and bring your ideas to life"
                breadcrumbs={[
                    { name: 'Home', href: '/' },
                    { name: 'Contact', href: '/contact' }
                ]}
                backgroundImage="/Babul Hossen Shuvo 33.jpg"
            />
            <Contact />
        </div>
    );
}
