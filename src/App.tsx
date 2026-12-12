import { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BundleSelector from '@/components/BundleSelector';
import Reviews from '@/components/Reviews';
import CheckoutForm from '@/components/CheckoutForm';
import StickyBar from '@/components/StickyBar';
import SuccessModal from '@/components/SuccessModal';
import { BUNDLES, type Bundle } from '@/data/product';

export default function App() {
  const [selectedBundle, setSelectedBundle] = useState<Bundle>(BUNDLES[1]);
  const [showSuccess, setShowSuccess] = useState(false);

  const scrollToCheckout = () => {
    document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelect = (bundle: Bundle) => {
    setSelectedBundle(bundle);
  };

  const page = useMemo(
    () => (
      <div className="min-h-screen bg-neutral-950 pb-24 font-sans text-neutral-100 antialiased sm:pb-0">
        <Header />
        <main>
          <Hero price={selectedBundle.price} onOrderClick={scrollToCheckout} />
          <BundleSelector selectedId={selectedBundle.id} onSelect={handleSelect} />
          <Reviews />
          <CheckoutForm
            bundle={selectedBundle}
            onSuccess={() => setShowSuccess(true)}
          />
        </main>
        <StickyBar price={selectedBundle.price} onOrderClick={scrollToCheckout} />
        <SuccessModal open={showSuccess} onClose={() => setShowSuccess(false)} />
      </div>
    ),
    [selectedBundle, showSuccess]
  );

  return page;
}
