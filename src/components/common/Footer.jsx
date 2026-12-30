"use client";
import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { RiFacebookCircleFill, RiLinkedinBoxFill } from "@remixicon/react";
import AutoplayVideo from "./AutoplayVideo";
import CustomLink from "./CustomLink";
import { siteConfig } from "@/config/site";

// `section` marks the group of pages a link stands for, so it stays highlighted on all of them
const links = [
  [
    { label: "Home", href: "/", section: "/" },
    { label: "About Us", href: "/about/company", section: "/about" },
    { label: "Expertise", href: "/expertise/ceo-board-search", section: "/expertise" },
    { label: "Industry Verticals", href: "/industry/industrial-energy-process", section: "/industry" },
    { label: "Insights", href: "/insights", section: "/insights" },
  ],
  [
    { label: "Contact", href: "/contact", section: "/contact" },
    { label: "Terms & Conditions", href: "/terms", section: "/terms" },
    { label: "Privacy Policy", href: "/privacy", section: "/privacy" },
  ],
];

const socials = [
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: RiFacebookCircleFill },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: RiLinkedinBoxFill },
];

const { phone, phoneOffice, email } = siteConfig.contact;
const contacts = [
  { label: phone, href: `tel:${phone.replace(/\s/g, "")}` },
  { label: phoneOffice, href: `tel:${phoneOffice.replace(/\s/g, "")}` },
  { label: email, href: `mailto:${email}` },
];

const Footer = () => {
  const section = `/${usePathname().split("/")[1]}`;

  return (
    <div className="relative overflow-clip w-full bg-blue py-10">
      <div className="container">
        <div className="bg-white rounded-3xl flex flex-col md:flex-row overflow-hidden relative">
          {/* The clip is lavender; the hue shift brings it to the brand wave blue */}
          <AutoplayVideo lazy className="absolute top-1/2 -translate-y-1/2 opacity-50 w-full mix-blend-multiply hue-rotate-[-35deg] saturate-150 pointer-events-none" src="/videos/wave_video.mp4" />

          {/* White column: logo, links, copyright */}
          <div className="flex-1 p-6 md:p-14 lg:p-16 relative z-10 flex flex-col justify-between">
            <div className="flex flex-col md:flex-row justify-between mb-12 md:mb-24 gap-10 md:gap-16">
              <CustomLink href="/" className="shrink-0 h-fit max-md:mx-auto">
                <Image src="/logo.webp" width={237} height={44} alt="WalkWater Talent Advisors" className="h-12 md:h-13 w-auto object-contain" />
              </CustomLink>

              <nav aria-label="Footer" className="grid grid-cols-2 md:flex gap-8 md:gap-20">
                {links.map((column, i) => (
                  <ul key={i} className="space-y-3 md:space-y-4">
                    {column.map((link) => (
                      <li key={link.href}>
                        <CustomLink
                          href={link.href}
                          aria-current={link.section === section ? "true" : undefined}
                          className={`text-base md:text-[1.125rem] underline-offset-4 transition-colors ${link.section === section ? "text-blue underline" : "text-body hover:text-green"}`}
                        >
                          {link.label}
                        </CustomLink>
                      </li>
                    ))}
                  </ul>
                ))}
              </nav>
            </div>

            <p className="text-base md:text-[1.125rem] leading-normal text-blue max-md:text-center">
              Copyright © {new Date().getFullYear()} WalkWater Talent Advisors.
              <br />
              All Rights Reserved.
            </p>
          </div>

          {/* Blue column: social links and contact details */}
          <div className="w-full md:w-[30%] lg:w-[26%] relative bg-sky p-6 md:p-10 flex flex-col justify-between max-md:items-center gap-5 text-white shrink-0">
            <ul className="relative flex md:flex-col gap-6 md:gap-4">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-base md:text-[1.125rem] hover:underline underline-offset-4">
                    <Icon size={22} aria-hidden="true" /> {label}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="relative space-y-2 md:space-y-3 max-md:text-center">
              {contacts.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="text-base md:text-[1.0625rem] font-bold hover:underline underline-offset-4">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
