import React from 'react';
import { motion } from 'framer-motion';
type LinkTreeProfileProps = {
  name?: string;
  bio?: string;
  avatarUrl?: string;
  services?: Array<{
    title: string;
    description: string;
    href?: string;
    disabled?: boolean;
  }>;
  socialLinks?: Array<{
    title: string;
    description: string;
    href?: string;
    disabled?: boolean;
  }>;
  copyright?: string;
};
const defaultServices = [{
  title: 'Framer Client Support',
  description: 'Landing Page, Multi-Page Website, CMS Support',
  href: '',
  disabled: false
}, {
  title: 'Lovable Client Support',
  description: 'MVP Development, Internal Solutions',
  href: '',
  disabled: false
}] as any[];
const defaultConsultation = [{
  title: '1:1 Consultation',
  description: 'Hourly Consultation Call',
  href: 'https://cal.com/lukasmargerie/60min',
  disabled: false
}, {
  title: '1:1 Consultation Series',
  description: '3 or 5 Session Series',
  href: 'mailto:lukas@prismato.io',
  disabled: false
}, {
  title: 'Live Events',
  description: 'Coming soon',
  href: '',
  disabled: true
}] as any[];
const defaultSocialLinks = [{
  title: 'Discord',
  description: 'Join over 250+ Creatives',
  href: 'https://discord.gg/vZxn6wZrDD',
  disabled: false
}, {
  title: 'YouTube',
  description: 'No-Code & Design',
  href: 'https://www.youtube.com/@lukas-margerie',
  disabled: false
}, {
  title: 'Resources',
  description: 'Free & Paid Products',
  href: 'https://lukas-margerie.lemonsqueezy.com/',
  disabled: false
}, {
  title: 'My Story',
  description: 'Coming Soon',
  href: '',
  disabled: true
}] as any[];
const CardLink = ({
  title,
  description,
  href,
  disabled
}: {
  title: string;
  description: string;
  href?: string;
  disabled?: boolean;
}) => {
  const content = <div className="flex flex-col gap-1 justify-end h-full p-5">
      <p className="text-white text-lg font-medium leading-[28.8px]">{title}</p>
      <p className="text-white/60 text-sm leading-[16.8px]">{description}</p>
    </div>;
  const baseClasses = 'block h-full w-full rounded-[10px] backdrop-blur-[10px] bg-white/[0.06] overflow-hidden transition-all duration-200';
  if (disabled) {
    return <div className={`${baseClasses} opacity-25 cursor-default`}>{content}</div>;
  }
  if (!href) {
    return <div className={baseClasses}>{content}</div>;
  }
  return <motion.a href={href} target="_blank" rel="noopener noreferrer" className={`${baseClasses} cursor-pointer`} whileHover={{
    scale: 1.02
  }} whileTap={{
    scale: 0.98
  }}>
      {content}
    </motion.a>;
};

// @component: LinkTreeProfile
export const LinkTreeProfile = ({
  name = 'Lukas Margerie',
  bio = 'I help aspiring and established web designers build high-converting websites by creating resources, templates, and live tutorials. I focus on empowering creatives with tools and knowledge to grow their skills and businesses.',
  avatarUrl = 'https://framerusercontent.com/images/NdZbrOcVDopm1Kg4JnIq3zbt4Uc.jpg',
  copyright = 'Copyright, Prismato LLC'
}: LinkTreeProfileProps) => {
  // @return
  return <div className="flex flex-col items-center justify-center gap-[60px] w-full max-w-[1000px] px-0 overflow-x-hidden overflow-y-hidden font-sans">
      <div className="flex flex-col gap-2.5 w-[1000px] pt-[60px] px-[60px] pb-0">
        <div className="flex flex-col gap-2.5 max-w-[420px] w-[420px]">
          <div className="flex items-center gap-1 h-[30px] w-[420px]">
            <div className="w-[30px] h-[30px] rounded-full overflow-hidden flex-shrink-0">
              <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-white text-2xl font-medium leading-[28.8px] whitespace-nowrap" style={{
            fontFamily: 'Caveat, sans-serif'
          }}>
              {name}
            </h2>
          </div>
          <div className="flex flex-col gap-5 w-[420px]">
            <p className="text-white/60 text-sm leading-[16.8px]">{bio}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 w-[1000px] py-[30px] px-[60px]">
        <div className="flex gap-2.5 w-[880px] h-[89.6px]">
          {defaultServices.map((service, index) => <div key={index} className="flex-1 h-full">
              <CardLink title={service.title} description={service.description} href={service.href} disabled={service.disabled} />
            </div>)}
        </div>

        <div className="flex gap-2.5 w-[880px] h-[89.6px]">
          {defaultConsultation.map((item, index) => <div key={index} className="flex-1 h-full">
              <CardLink title={item.title} description={item.description} href={item.href} disabled={item.disabled} />
            </div>)}
        </div>

        <div className="flex gap-2.5 w-[880px] h-[89.6px]">
          {defaultSocialLinks.map((link, index) => <div key={index} className="flex-1 h-full">
              <CardLink title={link.title} description={link.description} href={link.href} disabled={link.disabled} />
            </div>)}
        </div>
      </div>

      <div className="flex flex-col gap-2.5 w-[1000px] py-[30px] px-[60px]">
        <div className="flex items-center gap-1 h-[22.4px] w-[273px]">
          <p className="text-white/60 text-sm leading-[22.4px] whitespace-nowrap">
            {copyright}
          </p>
          <div className="w-[15px] h-[18px] flex-shrink-0">
            <video src="https://framerusercontent.com/assets/8Xgb93gHRiwTzxRlxAaPlThsrM.mp4" loop muted playsInline autoPlay className="w-full h-full object-cover rounded-none" style={{
            transform: 'rotate(-75deg)'
          }} />
          </div>
        </div>
      </div>
    </div>;
};