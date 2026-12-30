import React from "react";
import CardSlider from "@/components/common/CardSlider";
import SkeletonImage from "@/components/common/SkeletonImage";

// Rounded photo that settles into place on scroll. Give the box its shape with `className` (e.g. aspect-square).
const Photo = ({ src, alt, sizes, className = "" }) => (
  <div data-card className={`group relative overflow-hidden rounded-2xl bg-placeholder ${className}`}>
    <div data-card-media className="absolute inset-0">
      <SkeletonImage src={src} alt={alt} fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
    </div>
  </div>
);

// Four portrait photos in a row; more than four become a slider with arrows, fewer are centred
export const PhotoRow = ({ photos, label }) => (
  <CardSlider perView={4} label={label} center>
    {photos.map((photo) => (
      <Photo key={photo.src} {...photo} sizes="(min-width: 768px) 24vw, 72vw" className="aspect-233/275" />
    ))}
  </CardSlider>
);

export default Photo;
