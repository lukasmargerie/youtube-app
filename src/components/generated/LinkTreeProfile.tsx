import { SortableContainer } from "@/dnd-kit/SortableContainer";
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
  disabled: false,
  mpid: "17f1404c-cbc2-46d4-96d5-7674649b9471"
}, {
  title: 'Lovable Client Support',
  description: 'MVP Development, Internal Solutions',
  href: '',
  disabled: false,
  mpid: "0831ed6a-cd13-408c-a819-844a38a2854f"
}] as any[];
const defaultConsultation = [{
  title: '1:1 Consultation',
  description: 'Hourly Consultation Call',
  href: 'https://cal.com/lukasmargerie/60min',
  disabled: false,
  mpid: "48f4b9ff-efc6-4b5c-b71c-ff3ee98799c8"
}, {
  title: '1:1 Consultation Series',
  description: '3 or 5 Session Series',
  href: 'mailto:lukas@prismato.io',
  disabled: false,
  mpid: "416b5814-c11b-4fd9-8169-93d9c42ea905"
}, {
  title: 'Live Events',
  description: 'Coming soon',
  href: '',
  disabled: true,
  mpid: "c3ddd43c-3bb8-4204-b2d1-be3728600e46"
}] as any[];
const defaultSocialLinks = [{
  title: 'Discord',
  description: 'Join over 250+ Creatives',
  href: 'https://discord.gg/vZxn6wZrDD',
  disabled: false,
  mpid: "6ddd3691-782a-4fa4-9aa7-b239dc6ff699"
}, {
  title: 'YouTube',
  description: 'No-Code & Design',
  href: 'https://www.youtube.com/@lukas-margerie',
  disabled: false,
  mpid: "8c2a3aff-7d2c-4e39-ba94-53b0a57f7178"
}, {
  title: 'Resources',
  description: 'Free & Paid Products',
  href: 'https://lukas-margerie.lemonsqueezy.com/',
  disabled: false,
  mpid: "77c46192-5418-4a45-a127-de09b6a4a14a"
}, {
  title: 'My Story',
  description: 'Coming Soon',
  href: '',
  disabled: true,
  mpid: "dfe8a78b-490f-4f72-93dd-74ccda59ef23"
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
  const content = <SortableContainer dndKitId="4f571e0d-0d7f-4c3b-9a22-9ef5b3c85de2" containerType="regular" prevTag="div" className="flex flex-col gap-1 justify-end h-full p-5" data-magicpath-id="0" data-magicpath-path="LinkTreeProfile.tsx">
      <p className="text-white text-lg font-medium leading-[28.8px]" data-magicpath-id="1" data-magicpath-path="LinkTreeProfile.tsx">{title}</p>
      <p className="text-white/60 text-sm leading-[16.8px]" data-magicpath-id="2" data-magicpath-path="LinkTreeProfile.tsx">{description}</p>
    </SortableContainer>;
  const baseClasses = 'block h-full w-full rounded-[10px] backdrop-blur-[10px] bg-white/[0.06] overflow-hidden transition-all duration-200';
  if (disabled) {
    return <div className={`${baseClasses} opacity-25 cursor-default`} data-magicpath-id="3" data-magicpath-path="LinkTreeProfile.tsx">{content}</div>;
  }
  if (!href) {
    return <div className={baseClasses} data-magicpath-id="4" data-magicpath-path="LinkTreeProfile.tsx">{content}</div>;
  }
  return <motion.a data-magicpath-motion-tag="motion.a" href={href} target="_blank" rel="noopener noreferrer" className={`${baseClasses} cursor-pointer`} whileHover={{
    scale: 1.02
  }} whileTap={{
    scale: 0.98
  }} data-magicpath-id="5" data-magicpath-path="LinkTreeProfile.tsx">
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
  return <SortableContainer dndKitId="856d09dc-ce86-4877-ab21-ceec3bac38b5" containerType="regular" prevTag="div" className="flex flex-col items-center justify-center gap-[60px] w-full max-w-[1000px] px-0 overflow-x-hidden overflow-y-hidden font-sans" data-magicpath-id="6" data-magicpath-path="LinkTreeProfile.tsx">
      <SortableContainer dndKitId="2199adf2-ce20-441a-b252-5314c5f07378" containerType="regular" prevTag="div" className="flex flex-col gap-2.5 w-[1000px] pt-[60px] px-[60px] pb-0" data-magicpath-id="7" data-magicpath-path="LinkTreeProfile.tsx">
        <SortableContainer dndKitId="bdf5dd7f-a229-42ab-b002-fb1c8f8e8e05" containerType="regular" prevTag="div" className="flex flex-col gap-2.5 max-w-[420px] w-[420px]" data-magicpath-id="8" data-magicpath-path="LinkTreeProfile.tsx">
          <SortableContainer dndKitId="4df2d986-a4ca-4075-8f53-aa76efb19755" containerType="regular" prevTag="div" className="flex items-center gap-1 h-[30px] w-[420px]" data-magicpath-id="9" data-magicpath-path="LinkTreeProfile.tsx">
            <SortableContainer dndKitId="a42cd885-9062-4d13-8cb2-636c417cfd03" containerType="regular" prevTag="div" className="w-[30px] h-[30px] rounded-full overflow-hidden flex-shrink-0" data-magicpath-id="10" data-magicpath-path="LinkTreeProfile.tsx">
              <img src={avatarUrl} alt={name} className="w-full h-full object-cover" data-magicpath-id="11" data-magicpath-path="LinkTreeProfile.tsx" />
            </SortableContainer>
            <h2 className="text-white text-2xl font-medium leading-[28.8px] whitespace-nowrap" style={{
            fontFamily: 'Caveat, sans-serif'
          }} data-magicpath-id="12" data-magicpath-path="LinkTreeProfile.tsx">
              {name}
            </h2>
          </SortableContainer>
          <SortableContainer dndKitId="28a19422-0719-411a-b99c-94b3f0c30967" containerType="regular" prevTag="div" className="flex flex-col gap-5 w-[420px]" data-magicpath-id="13" data-magicpath-path="LinkTreeProfile.tsx">
            <p className="text-white/60 text-sm leading-[16.8px]" data-magicpath-id="14" data-magicpath-path="LinkTreeProfile.tsx">{bio}</p>
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>

      <SortableContainer dndKitId="8aa2cc6c-4a82-48b2-b62a-093b37935ad7" containerType="regular" prevTag="div" className="flex flex-col gap-2.5 w-[1000px] py-[30px] px-[60px]" data-magicpath-id="15" data-magicpath-path="LinkTreeProfile.tsx">
        <SortableContainer dndKitId="12c61059-1f84-49a3-8ad3-b26bb5f43dd0" containerType="collection" prevTag="div" className="flex gap-2.5 w-[880px] h-[89.6px]" data-magicpath-id="16" data-magicpath-path="LinkTreeProfile.tsx">
          {defaultServices.map((service, index) => <div key={index} className="flex-1 h-full" data-magicpath-uuid={(service as any)["mpid"] ?? "unsafe"} data-magicpath-id="17" data-magicpath-path="LinkTreeProfile.tsx">
              <CardLink title={service.title} description={service.description} href={service.href} disabled={service.disabled} data-magicpath-uuid={(service as any)["mpid"] ?? "unsafe"} data-magicpath-id="18" data-magicpath-path="LinkTreeProfile.tsx" />
            </div>)}
        </SortableContainer>

        <SortableContainer dndKitId="2fafd5e8-b27f-4deb-b7a4-08d89fcf8a32" containerType="collection" prevTag="div" className="flex gap-2.5 w-[880px] h-[89.6px]" data-magicpath-id="19" data-magicpath-path="LinkTreeProfile.tsx">
          {defaultConsultation.map((item, index) => <div key={index} className="flex-1 h-full" data-magicpath-uuid={(item as any)["mpid"] ?? "unsafe"} data-magicpath-id="20" data-magicpath-path="LinkTreeProfile.tsx">
              <CardLink title={item.title} description={item.description} href={item.href} disabled={item.disabled} data-magicpath-uuid={(item as any)["mpid"] ?? "unsafe"} data-magicpath-id="21" data-magicpath-path="LinkTreeProfile.tsx" />
            </div>)}
        </SortableContainer>

        <SortableContainer dndKitId="afada085-36d1-46e5-aa76-aecc4a1f2397" containerType="collection" prevTag="div" className="flex gap-2.5 w-[880px] h-[89.6px]" data-magicpath-id="22" data-magicpath-path="LinkTreeProfile.tsx">
          {defaultSocialLinks.map((link, index) => <div key={index} className="flex-1 h-full" data-magicpath-uuid={(link as any)["mpid"] ?? "unsafe"} data-magicpath-id="23" data-magicpath-path="LinkTreeProfile.tsx">
              <CardLink title={link.title} description={link.description} href={link.href} disabled={link.disabled} data-magicpath-uuid={(link as any)["mpid"] ?? "unsafe"} data-magicpath-id="24" data-magicpath-path="LinkTreeProfile.tsx" />
            </div>)}
        </SortableContainer>
      </SortableContainer>

      <SortableContainer dndKitId="16be3a33-1502-4760-9a24-11592a2b4263" containerType="regular" prevTag="div" className="flex flex-col gap-2.5 w-[1000px] py-[30px] px-[60px]" data-magicpath-id="25" data-magicpath-path="LinkTreeProfile.tsx">
        <SortableContainer dndKitId="940ee88e-443c-4384-a765-0d4a21809cc2" containerType="regular" prevTag="div" className="flex items-center gap-1 h-[22.4px] w-[273px]" data-magicpath-id="26" data-magicpath-path="LinkTreeProfile.tsx">
          <p className="text-white/60 text-sm leading-[22.4px] whitespace-nowrap" data-magicpath-id="27" data-magicpath-path="LinkTreeProfile.tsx">
            {copyright}
          </p>
          <SortableContainer dndKitId="e270f816-b2ca-4093-b8ff-de4b576f3732" containerType="regular" prevTag="div" className="w-[15px] h-[18px] flex-shrink-0" data-magicpath-id="28" data-magicpath-path="LinkTreeProfile.tsx">
            <video src="https://framerusercontent.com/assets/8Xgb93gHRiwTzxRlxAaPlThsrM.mp4" loop muted playsInline autoPlay className="w-full h-full object-cover rounded-none" style={{
            transform: 'rotate(-75deg)'
          }} data-magicpath-id="29" data-magicpath-path="LinkTreeProfile.tsx" />
          </SortableContainer>
        </SortableContainer>
      </SortableContainer>
    </SortableContainer>;
};