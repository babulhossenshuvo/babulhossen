import PageHeader from '@/components/common/PageHeader';
import Services from '@/components/sections/Services';

export default function ServicesPage() {
    return (
        <div className="flex flex-col">
            <PageHeader
                title="My Services"
                subtitle="Comprehensive solutions tailored to transform your ideas into reality"
                breadcrumbs={[
                    { name: 'Home', href: '/' },
                    { name: 'Services', href: '/services' }
                ]}
                backgroundImage="/Babul Hossen Shuvo 27.jpg"
            />
            <Services />
        </div>
    );
}
