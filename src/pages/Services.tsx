import MainLayout from '@/components/MainLayout';
import ServicesListing from '@/components/ServicesListing';

const Services = () => {
  return (
    <MainLayout layoutType="public">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <ServicesListing />
      </div>
    </MainLayout>
  );
};

export default Services;

