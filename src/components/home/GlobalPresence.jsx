"use client";
import React from "react";
import Image from "next/image";
import SkeletonImage from "@/components/common/SkeletonImage";

const locations = [
  {
    id: 1,
    city: "Bangalore",
    phone: ["+91 99720 94034", "+91 98450 93409"],
    address: "3rd Floor, Central Quay, 35/1, Yellappa Chetty Layout, Ulsoor Road.\nBangalore – 560 042.",
    map: "https://www.google.com/maps?ll=12.975527,77.616141&z=13&t=m&hl=en&gl=IN&mapclient=embed&cid=8917403594044300598",
    img: "/images/homepage/global_presence/bangalore-office.webp"
  },
  {
    id: 2,
    city: "Gurgaon",
    phone: ["+91 88006 55008"],
    address: "Suite #515, Whizdom Club by MQDC, 5th Floor, Tapasya One, Golf Course Road, Sector 53,\nGurgaon – 122022.",
    map: "https://www.google.com/maps?ll=28.436792,77.103118&z=13&t=m&hl=en&gl=IN&mapclient=embed&cid=5043732642565981673",
    img: "/images/homepage/global_presence/gurgaon-office.webp"
  },
  {
    id: 3,
    city: "Mumbai",
    phone: ["+91 98676 63268"],
    address: "Regus, Unit No. B-501, 5th Floor, Wing ‘B’, Supreme Business Park, Supreme City, Powai.\nMumbai – 400 076.",
    map: "https://www.google.com/maps?ll=19.111139,72.908617&z=13&t=m&hl=en&gl=IN&mapclient=embed&cid=2540358889807036414",
    img: "/images/homepage/global_presence/mumbai-office.webp"
  },
  {
    id: 4,
    city: "Pune",
    phone: ["+91 98192 86785"],
    address: "Regus Magarpatta, Level-6, Pentagon Tower P-2, Magarpatta City, Hadapsar\nPune – 411 013.",
    map: "https://www.google.com/maps?ll=18.511749,73.925632&z=14&t=m&hl=en&gl=IN&mapclient=embed&cid=6447511236994343969",
    img: "/images/homepage/global_presence/pune-office.webp"
  },
  {
    id: 5,
    city: "USA",
    phone: ["+91 98452 12997"],
    address: "Pacific Workplaces, 10080 N Wolfe Rd STE SW3200, Cupertino, CA 95014-2594.",
    map: "https://www.google.com/maps/place/Pacific+Workplaces+-+Office+Space+Cupertino/@37.325611,-122.015468,2770m/data=!3m1!1e3!4m6!3m5!1s0x808fb5a6aa1ebae9:0xe9eb6f074bf1d1d1!8m2!3d37.3239277!4d-122.0130262!16s%2Fg%2F1tj73v8f?hl=en&entry=ttu&g_ep=EgoyMDI2MDgyNC4wIKXMDSoASAFQAw%3D%3D",
    img: "/images/homepage/global_presence/usa-office.webp"
  },
];

const GlobalPresence = () => {
  return (
    <div id="global-presence" className="w-full bg-white py-section scroll-mt-header">
      <div className="container h-fit! space-y-stack">

        <h2 data-heading-effect className="section-title w-fit mx-auto text-blue">
          Global Presence
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid">
          {locations.map((loc) => (
            <a
              key={loc.id}
              href={loc.map}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-tint border border-line hover:bg-green rounded-2xl p-card flex gap-4 md:gap-5 relative overflow-hidden group transition-colors duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative size-24 md:size-[7.5rem] shrink-0 rounded-lg overflow-hidden bg-placeholder">
                <SkeletonImage
                  data-img-effect
                  src={loc.img}
                  fill
                  sizes="128px"
                  alt={`WalkWater office building in ${loc.city === "USA" ? "Cupertino, USA" : loc.city}`}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="pr-10 min-w-0">
                <h3 className="h5 text-blue transition-colors duration-300 group-hover:text-white mb-1">
                  {loc.city}
                </h3>
                <p className="text-blue text-sm md:text-base font-bold transition-colors duration-300 group-hover:text-white mb-1.5 flex flex-wrap gap-x-4">
                  {loc.phone.map((num) => (
                    <span
                      key={num}
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.href = `tel:${num.replace(/\s/g, "")}`; }}
                      className="hover:underline cursor-pointer"
                    >
                      {num}
                    </span>
                  ))}
                </p>
                <p className="text-body text-sm md:text-base leading-normal whitespace-pre-line transition-colors duration-300 group-hover:text-white/90">
                  {loc.address}
                </p>
              </div>

              {/* Map Icon */}
              <div className="absolute top-3 right-3 md:top-4 md:right-4 size-7 rounded-md overflow-hidden center transition-transform duration-300 group-hover:scale-110">
                <SkeletonImage src="/icons/map_bg.svg" fill sizes="28px" className="object-cover" />
                <Image src="/icons/location_target.svg" width={14} height={14} className="relative w-3.5" alt="" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GlobalPresence;
