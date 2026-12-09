import { HeroSection } from '../components/home/HeroSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection';
import { EditorialSection } from '../components/home/EditorialSection';
import { BenefitsAndNewsletter } from '../components/home/BenefitsAndNewsletter';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle();

  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <EditorialSection />
      <BenefitsAndNewsletter />
    </>
  );
}
