import data from '@/data/personal.json';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-transparent relative overflow-hidden py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex justify-center items-center">
                <div className="text-sm text-neutral-600 text-center">
                    © {currentYear} <span className="font-semibold text-neutral-900">{data.basic.fullName}</span>. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
