import { RiArrowRightLine } from '@remixicon/react'
import CustomLink from './CustomLink'
import React from 'react'

const Button = ({ label, href = "/", className = "", theme = "outline", size = "md", ariaLabel }) => {
  // Use bg-[#ffffff] instead of bg-white: globals.css forces `.bg-white` with !important,
  // which blocks every hover background on elements carrying that class.
  const getThemeStyles = () => {
    switch (theme) {
      case "solid":
        return {
          link: "bg-blue text-[#ffffff] border-blue hover:bg-[#ffffff] hover:text-blue hover:border-blue",
          icon: "bg-[#ffffff] text-blue group-hover:bg-blue group-hover:text-[#ffffff]"
        };
      case "light":
        return {
          link: "bg-[#ffffff] text-blue border-[#ffffff] hover:bg-transparent hover:text-[#ffffff] hover:border-[#ffffff]",
          icon: "bg-blue text-[#ffffff] group-hover:bg-[#ffffff] group-hover:text-blue"
        };
      // Stays white on hover (only the arrow animates), for buttons sitting on cards that turn green
      case "white":
        return {
          link: "bg-[#ffffff] text-blue border-[#ffffff]",
          icon: "bg-blue text-[#ffffff]"
        };
      case "green":
        return {
          link: "bg-green text-[#ffffff] border-green hover:bg-blue hover:border-blue",
          icon: "bg-[#ffffff] text-green group-hover:text-blue"
        };
      case "transparent":
        return {
          link: "bg-transparent text-[#ffffff] border-[#ffffff] hover:bg-[#ffffff] hover:text-blue hover:border-[#ffffff]",
          icon: "bg-[#ffffff] text-blue group-hover:bg-blue group-hover:text-[#ffffff]"
        };
      case "outline":
      default:
        return {
          link: "bg-[#ffffff] text-blue border-blue hover:bg-blue hover:text-[#ffffff] hover:border-blue",
          icon: "bg-blue text-[#ffffff] group-hover:bg-[#ffffff] group-hover:text-blue"
        };
    }
  };

  const { link: themeLinkClass, icon: themeIconClass } = getThemeStyles();

  return (
    <CustomLink href={href} aria-label={ariaLabel} className={`group border w-fit ${size === "lg" ? "p-2.5 pl-4 text-base" : "p-2 pl-3 text-sm"} rounded-full flex items-center gap-x-2 transition-all duration-300 pointer-events-auto ${themeLinkClass} ${className}`}>
        <span className='font-bold transition-all duration-300'>{label}</span>
        <span className={`relative p-1 center rounded-full overflow-hidden transition-all duration-300 ${themeIconClass}`}>
          <RiArrowRightLine size={14} className='group-hover:translate-x-[120%] transition-all duration-300' />
          <RiArrowRightLine size={14} className='absolute -translate-x-[120%] group-hover:translate-x-0 transition-all duration-300' />
        </span>
    </CustomLink>
  )
}

export default Button