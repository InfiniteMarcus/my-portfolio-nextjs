import type { IconType } from "react-icons";
import {
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import type { SocialIconName } from "../../data/resume";

type Props = {
  alt: string;
  icon: SocialIconName;
  href: string;
};

const iconMap: Record<SocialIconName, IconType> = {
  facebook: FaFacebook,
  x: FaXTwitter,
  linkedin: FaLinkedin,
  youtube: FaYoutube,
  instagram: FaInstagram,
  github: FaGithub,
  email: FaEnvelope,
};

const Icon = ({ alt, icon, href }: Props) => {
  const IconComponent = iconMap[icon];

  return (
    <a
      className="block max-w-[112px] w-24 h-24 sm:w-28 sm:h-28 mx-auto transition-transform duration-300"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={alt}
    >
      <div className="w-full h-full rounded-full bg-[#1e1e1e]/75 hover:bg-[#1e1e1e] border border-white/10 hover:border-brand-primary/50 text-white/85 hover:text-white opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500 cursor-pointer overflow-hidden flex items-center justify-center">
        <IconComponent
          className="w-11 h-11 sm:w-12 sm:h-12"
          aria-hidden="true"
        />
      </div>
    </a>
  );
};

export default Icon;
