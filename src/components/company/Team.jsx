"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RiAddLine, RiCloseLine, RiLinkedinBoxFill } from "@remixicon/react";
import { foundingTeam, leadershipTeam } from "@/data/teamData";

const portraitBg = "bg-linear-to-b from-[#EAF1DD] from-15% to-[#86B039]";

const MemberCard = ({ member, onOpen }) => (
  <li data-card className="group relative text-center">
    <div className={`relative aspect-9/10 overflow-hidden rounded-2xl ${portraitBg}`}>
      <div className="absolute inset-0 bg-[#00689F] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <Image
        src={member.img}
        alt={member.name}
        fill
        sizes="(min-width: 768px) 24vw, 46vw"
        className="object-cover object-bottom origin-bottom transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* Always shown on touch screens, where there is no hover to hint at the bio */}
      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 size-9 center rounded-full bg-[#ffffff] text-[#86B039] shadow-md transition-[opacity,translate] duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-3 group-hover:opacity-100 group-hover:translate-y-0">
        <RiAddLine size={20} aria-hidden="true" />
      </span>
    </div>

    <h4 className="mt-4 text-base! md:text-[1.25rem]! text-[#00689F] transition-colors duration-300 group-hover:text-[#86B039]">
      {/* The button covers the whole card; the LinkedIn link sits above it */}
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={(e) => onOpen(member, e.detail > 0)}
        className="font-[inherit] after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#00689F]"
      >
        {member.name}
      </button>
    </h4>
    <p className="mt-1.5 font-bold leading-snug text-[#657882]">{member.role}</p>
    {member.practice && <p className="mt-0.5 leading-snug text-[#657882]">{member.practice}</p>}
    <a
      href={member.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${member.name} on LinkedIn`}
      className="relative z-10 mt-2 inline-block text-[#00689F] transition-colors duration-300 hover:text-[#86B039]"
    >
      <RiLinkedinBoxFill size={30} aria-hidden="true" />
    </a>
  </li>
);

const unlockScroll = () => {
  window.lenis?.start();
  document.documentElement.style.overflow = "";
};

const Team = () => {
  const dialogRef = useRef(null);
  const openedByPointer = useRef(false);
  // Stays set after closing, so the bio is still there while the dialog fades out
  const [member, setMember] = useState(null);

  const open = (person, byPointer) => {
    openedByPointer.current = byPointer;
    setMember(person);
    dialogRef.current.showModal();
    window.lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  };

  // The dialog hands focus back to the card. Keyboard users need that; after a click or tap it
  // would only leave the card looking selected.
  const onClosed = () => {
    unlockScroll();
    if (openedByPointer.current) document.activeElement?.blur();
  };

  // Leaving the page with a bio open (browser back) never fires the dialog's close event
  useEffect(() => unlockScroll, []);

  const groups = [
    { label: "Founding Team", members: foundingTeam },
    { label: "Leadership Team", members: leadershipTeam },
  ];

  return (
    <section className="py-section bg-[#ffffff]">
      <div className="container h-fit!">
        <h2 data-heading-effect className="section-title w-fit mx-auto text-center text-[#00689F]">
          Get to Know Our Team
        </h2>

        {groups.map((group) => (
          <div key={group.label} className="mt-10 md:mt-14 first-of-type:mt-8">
            <h3 data-para-effect className="text-[1.5rem]! text-center text-[#86B039]">{group.label}</h3>
            <ul className="mt-6 md:mt-8 grid grid-cols-2 md:grid-cols-4 gap-x-grid gap-y-10">
              {group.members.map((person) => (
                <MemberCard key={person.name} member={person} onOpen={open} />
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Native dialog: keeps focus inside, closes on Esc and hands focus back to the card */}
      <dialog
        ref={dialogRef}
        aria-labelledby="member-name"
        onClose={onClosed}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current.close()}
        className="m-auto w-[min(68rem,calc(100vw-2rem))] max-w-none max-h-[88svh] overflow-hidden rounded-3xl bg-[#ffffff] p-0 text-[#657882] shadow-2xl opacity-0 translate-y-6 transition-[opacity,translate,overlay,display] transition-discrete duration-400 ease-out open:opacity-100 open:translate-y-0 starting:open:opacity-0 starting:open:translate-y-6 backdrop:bg-[#0b1620]/0 backdrop:backdrop-blur-sm backdrop:transition-colors backdrop:duration-400 open:backdrop:bg-[#0b1620]/60 motion-reduce:transition-none"
      >
        {member && (
          <div data-lenis-prevent className="max-h-[88svh] overflow-y-auto overscroll-contain p-5 md:p-10 grid md:grid-cols-[17rem_1fr] gap-6 md:gap-10 items-start">
            <div className="md:sticky md:top-0 max-md:grid max-md:grid-cols-[7rem_1fr] max-md:gap-4 max-md:items-center max-md:pr-10">
              <div className={`relative aspect-9/10 overflow-hidden rounded-2xl ${portraitBg}`}>
                <Image src={member.img} alt="" fill sizes="17rem" className="object-cover object-bottom" />
              </div>
              <div className="md:mt-5">
                <h3 id="member-name" className="text-[1.5rem]! text-[#00689F]">{member.name}</h3>
                <p className="mt-1.5 font-bold leading-snug">{member.role}</p>
                {member.practice && <p className="mt-0.5 leading-snug">{member.practice}</p>}
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="mt-3 inline-block text-[#00689F] transition-colors duration-300 hover:text-[#86B039]"
                >
                  <RiLinkedinBoxFill size={30} aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="space-y-4 leading-relaxed md:pr-12">
              {member.bio.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
        )}
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current.close()}
          className="absolute top-4 right-4 size-10 center rounded-full border border-[#00689F]/20 bg-[#F7F8FF] text-[#00689F] transition-colors duration-300 hover:bg-[#00689F] hover:text-[#ffffff]"
        >
          <RiCloseLine size={22} aria-hidden="true" />
        </button>
      </dialog>
    </section>
  );
};

export default Team;
