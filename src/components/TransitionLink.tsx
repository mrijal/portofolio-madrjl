"use client";

import { useTransition } from "./TransitionProvider";
import { usePathname } from "next/navigation";

interface Props {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export default function TransitionLink({ href, label, className, children, onClick }: Props) {
  const { navigate } = useTransition();
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (pathname === href) return;
    if (onClick) onClick();
    navigate(href, label);
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
