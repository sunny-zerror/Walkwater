import Button from "@/components/common/Button";
import PageHero from "@/components/common/PageHero";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageHero title="Page Not Found" desc="The page you are looking for has moved or no longer exists." img="/images/banners/legal.webp" alt="Ripples on a pale blue water surface" />
      <div className="container h-fit! py-section flex flex-wrap justify-center gap-4">
        <Button label="Back to Home" href="/" theme="solid" size="lg" />
        <Button label="Contact Us" href="/contact" size="lg" />
      </div>
    </>
  );
}
