import { banners } from "../data/bannerData";

function PromoBannerSlider() {
  return (
    <div className="space-y-16">

      {banners.map((banner)=>(
        <div key={banner.id} className="bg-gray-100 flex items-center justify-between p-12">

          <img src={banner.image} className="w-[400px]" />

          <div>
            <h2 className="text-5xl font-bold">{banner.title}</h2>
            <p className="mt-3 text-lg">{banner.subtitle}</p>
            <button className="bg-black text-white px-6 py-3 mt-5">
              SHOP NOW
            </button>
          </div>

        </div>
      ))}

    </div>
  );
}