import React from 'react';
import {
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MessageSquare,
  Globe
} from 'lucide-react';
import { SocialLinkItem, SocialPlatform } from '../types';

interface SocialIconsRowProps {
  links: SocialLinkItem[];
  size?: 'sm' | 'md';
  variant?: 'footer' | 'topbar';
}

export const getSocialPlatformIcon = (platform: SocialPlatform, className = 'w-4 h-4') => {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'facebook':
      return <Facebook className={className} />;
    case 'instagram':
      return <Instagram className={className} />;
    case 'twitter':
      return <Twitter className={className} />;
    case 'youtube':
      return <Youtube className={className} />;
    case 'whatsapp':
      return <MessageSquare className={className} />;
    default:
      return <Globe className={className} />;
  }
};

export const SocialIconsRow: React.FC<SocialIconsRowProps> = ({
  links,
  size = 'md',
  variant = 'footer'
}) => {
  const activeLinks = [...links]
    .filter((l) => l.isEnabled && l.url.trim().length > 0)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  if (activeLinks.length === 0) return null;

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {activeLinks.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className={
            variant === 'topbar'
              ? 'w-6 h-6 rounded-full bg-[#5D3D30] hover:bg-[#C18A3D] hover:text-[#241914] flex items-center justify-center text-[#F3EDE4] transition-colors'
              : size === 'sm'
              ? 'w-7 h-7 rounded-full bg-[#5D3D30] hover:bg-[#955D3F] flex items-center justify-center text-[#F3EDE4] hover:text-white transition-colors'
              : 'w-8 h-8 rounded-full bg-[#5D3D30] hover:bg-[#C18A3D] hover:text-[#241914] flex items-center justify-center text-[#F3EDE4] transition-colors'
          }
        >
          {getSocialPlatformIcon(item.platform, variant === 'topbar' ? 'w-3 h-3' : 'w-4 h-4')}
        </a>
      ))}
    </div>
  );
};
