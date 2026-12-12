import { Mark } from "./Logo";
import { Phone } from "./Phone";
import { HomeScreen, TrackScreen } from "./screens";
import { StoreButtons } from "./StoreButtons";

export function Download({ images }: { images: Record<string, string> }) {
  return (
    <section id="download" className="bg-white pb-20 sm:pb-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[40px] bg-growth-soft px-7 pt-14 sm:px-14 lg:pt-0">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="lg:py-20">
              <Mark size={56} />
              <h2 className="section-title mt-6">Get the Bates app</h2>
              <p className="lead mt-4 max-w-md">
                Sell cards, buy cards and trade USDT from your phone. The app is on its way to
                Android and iPhone.
              </p>
              <div className="mt-8">
                <StoreButtons />
              </div>
            </div>
            <div
              className="relative mx-auto h-[420px] w-full max-w-[460px] sm:h-[480px]"
              aria-hidden="true"
            >
              <div className="absolute bottom-[-140px] left-0 origin-bottom-left -rotate-6 scale-[0.8] sm:scale-90">
                <Phone width={270}>
                  <TrackScreen />
                </Phone>
              </div>
              <div className="absolute right-0 bottom-[-100px] origin-bottom-right rotate-3 scale-[0.85] sm:scale-95">
                <Phone width={280}>
                  <HomeScreen images={images} />
                </Phone>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
