import type { IconType } from 'svelte-icons-pack';
import { BsGithub, BsTwitterX, BsLinkedin } from 'svelte-icons-pack/bs';

export interface NavLink {
  href: string;
  label: string;
  icon?: IconType;
}

export const nav: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/library', label: 'Library' },
];

export const links: NavLink[] = [
  { href: 'https://github.com/leonardcser', label: 'GitHub', icon: BsGithub },
  { href: 'https://x.com/LeonardCser', label: 'X', icon: BsTwitterX },
  { href: 'https://www.linkedin.com/in/leonardcsrs/', label: 'LinkedIn', icon: BsLinkedin },
  { href: 'mailto:leonard.cseres@devleo.ch', label: 'Contact' },
];

export function isActive(href: string, pathname: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}
