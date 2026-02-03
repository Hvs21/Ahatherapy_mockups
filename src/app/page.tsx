
import { PresentationContainer } from '@/components/PresentationContainer';
import { HeroSection } from '@/components/HeroSection';
import { VisionSection } from '@/components/VisionSection';
import { ShiftSection } from '@/components/ShiftSection';
import { CatalystSection } from '@/components/CatalystSection';
import { CounselorFeatureSection } from '@/components/CounselorFeatureSection';
import { StudentFeatureSection } from '@/components/StudentFeatureSection';
import { AdminFeatureSection } from '@/components/AdminFeatureSection';
import { ComplianceSection } from '@/components/ComplianceSection';
import { ProposalSection } from '@/components/ProposalSection';

export const metadata = {
    title: 'Aha Therapy | Institutional',
    description: 'The Operating System for Student Success.',
};

export default function Home() {
    const slides = [
        <HeroSection key="hero" />,
        <ShiftSection key="shift" />,
        <VisionSection key="vision" />,
        <CatalystSection key="catalyst" />,
        <StudentFeatureSection key="student" />,
        <AdminFeatureSection key="admin" />,
        <CounselorFeatureSection key="counselor" />,
        <ComplianceSection key="compliance" />,
        <ProposalSection key="proposal" />,
    ];

    return (
        <main className="bg-zinc-950 min-h-screen scroll-smooth">
            <PresentationContainer>
                {slides}
            </PresentationContainer>
        </main>
    );
}
