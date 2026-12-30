import React from "react";
import { siteConfig } from "@/config/site";

export const MailLink = ({ email = siteConfig.contact.email }) => (
  <a href={`mailto:${email}`} className="text-green underline decoration-1 underline-offset-4 transition-colors hover:text-blue break-words">{email}</a>
);

const ClosingLine = () => (
  <p data-para-effect className="section-desc text-center">
    To experience the WalkWater Way, write to us at <MailLink />
  </p>
);

export default ClosingLine;
