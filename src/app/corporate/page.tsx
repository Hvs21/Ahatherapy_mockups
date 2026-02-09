
import { PresentationContainer } from '@/components/PresentationContainer';
import { CorporateHeroSection } from '@/components/corporate/CorporateHeroSection';
import { EmployeeBurnoutSection } from '@/components/corporate/EmployeeBurnoutSection';
import { BrokenInfrastructureSection } from '@/components/corporate/BrokenInfrastructureSection';
import { AhaSolutionSection } from '@/components/corporate/AhaSolutionSection';
import { HeatmapFeatureSection } from '@/components/corporate/HeatmapFeatureSection';
import { AICompanionFeatureSection } from '@/components/corporate/AICompanionFeatureSection';
import { SuperTherapistSection } from '@/components/corporate/SuperTherapistSection';
import { FinalOfferingSection } from '@/components/corporate/FinalOfferingSection';
import { DemoCTASection } from '@/components/corporate/DemoCTASection';

export const metadata = {
    title: 'Aha Therapy | Corporate Employee Wellness',
    description: 'The Operating System for Culture.',
};

export default function CorporatePage() {
    const slides = [
        <CorporateHeroSection key="hero" />,
        <EmployeeBurnoutSection key="burnout" />,
        <BrokenInfrastructureSection key="infra" />,
        <AhaSolutionSection key="solution" />,
        <HeatmapFeatureSection key="heatmap" />,
        <AICompanionFeatureSection key="companion" />,
        <SuperTherapistSection key="therapist" />,
        <FinalOfferingSection key="offering" />,
        <DemoCTASection key="cta" />,
    ];

    return (
        <main className="bg-zinc-950 min-h-screen scroll-smooth">
            <PresentationContainer>
                {slides}
            </PresentationContainer>
        </main>
    );
}
