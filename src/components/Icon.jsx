import { FiMail, FiGithub, FiLinkedin, FiSun, FiMoon, FiDownload, FiArrowRight, FiArrowUpRight, FiLock, FiUser } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const map = {
  email: FiMail, github: FiGithub, linkedin: FiLinkedin, whatsapp: FaWhatsapp,
  sun: FiSun, moon: FiMoon, download: FiDownload, arrow: FiArrowRight,
  external: FiArrowUpRight, lock: FiLock, user: FiUser
};

function Icon({ name, ...props }) {
  const Cmp = map[name];
  return Cmp ? <Cmp aria-hidden="true" {...props} /> : null;
}

export default Icon;
