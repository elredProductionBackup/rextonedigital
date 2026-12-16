import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

type BannerFrame = {
  id: string;
  label: string;
  href: string;
  /** 'light' = white banner (dark arrow), 'dark' = photo banner (white arrow) */
  theme: 'light' | 'dark';
  /** Logo shown top-left on the banner. Leave out if the artwork already carries it. */
  logo?: React.ReactNode;
  desktop: { src: string; width: number; height: number };
  mobile: { src: string; width: number; height: number };
};

const BANNER_FRAMES: BannerFrame[] = [
  {
    id: 'prive',
    label: 'Privé',
    href: 'https://theprive.network',
    theme: 'dark',
    logo: (
      <Image
      src="/prive.svg"
      alt="Privé"
      width={500}
      height={500}
      className="object-contain object-left w-auto h-auto max-w-[100px] md:max-w-[220px]"
      />
    ),
    desktop: { src: '/asset/frames/prive-desktop.webp', width: 2160, height: 920 },
    mobile: { src: '/asset/frames/prive-mobile.webp', width: 670, height: 700 },
  },
  {
    id: 'tpn',
    label: 'The Professionals Network',
    href: 'http://theprofessionals.network/',
    theme: 'light',
   logo: (
      <Image
        src="/tpn-logo.svg"
        alt="The Professionals Network"
        width={500}
        height={500}
        className="object-contain object-left w-auto h-auto max-w-[170px] md:max-w-[220px]"
      />
    ),
    desktop: { src: '/asset/frames/tpn-desktop.webp', width: 2160, height: 920 },
    mobile: { src: '/asset/frames/tpn-mobile.webp', width: 670, height: 700 },
  }
];

const BannerFrameView = ({ frame }: { frame: BannerFrame }) => {
  const light = frame.theme === 'light';

  return (
    <Link
      href={frame.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${frame.label} in a new tab`}
      className="bf-frame group relative block w-full rounded-[24px] md:rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-[#C01823] focus-visible:ring-offset-2"
    >
      {/* Mobile */}
      <Image
        src={frame.mobile.src}
        alt={frame.label}
        width={frame.mobile.width}
        height={frame.mobile.height}
        sizes="100vw"
        className="block h-auto w-full md:hidden"
      />
      {/* Desktop */}
      <Image
        src={frame.desktop.src}
        alt={frame.label}
        width={frame.desktop.width}
        height={frame.desktop.height}
        sizes="(max-width: 1300px) 100vw, 1300px"
        className="hidden h-auto w-full md:block"
      />

      {/* Logo + arrow overlay */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 md:p-8">
        <div>{frame.logo}</div>
        <span
          className={`flex h-[36px] w-[36px] md:h-[48px] md:w-[48px] shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-colors duration-300 ${
            light
              ? 'border border-[#C01823]/25 bg-white/60 group-hover:bg-white/90'
              : 'border border-white/15 bg-white/10 group-hover:bg-white/20'
          }`}
        >
          <Image
            src="/asset/arrow.svg"
            alt=""
            width={18}
            height={18}
            className={`object-contain transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] ${light ? 'brightness-0 opacity-75' : ''}`}
          />
        </span>
      </div>
    </Link>
  );
};

const INTRO = (
  <div className="w-full max-w-[1200px] flex flex-col justify-center gap-6 text-[#333333] font-inter mb-16 text-center">
    <p className="text-[14px] md:text-[22px] font-medium leading-[1.4]">
      There are thousands of networks today; social, professional, charitable and more. <br />
      Yet most underutilise their greatest asset:
      <span className="font-extrabold italic"> the intelligence and lived experience of their own members.</span>
    </p>
    <p className="text-[14px] md:text-[22px] font-medium leading-[1.4]">
      While many networks focus heavily on events and programming, only few systematically unlock the
      <span className="font-extrabold italic"> compounding value that exists within the membership itself.</span>
    </p>
    <p className="text-[14px] md:text-[22px] font-medium leading-[1.4]">
      Our belief is simple:
      <span className="font-extrabold italic"> The future of high value networks lies not in more activity, but in deeper, more intelligent member-to-member value creation.</span>
    </p>
    <p className="text-[14px] md:text-[22px] font-medium leading-[1.4]">
      We are building the world’s most intelligent learning and collaboration ecosystem, one where insight, experience and access are intentionally activated so that
      <span className="font-extrabold italic"> member intelligence compounds over time.</span>
    </p>
    <p className="text-[14px] md:text-[22px] font-medium leading-[1.4]">
      Our approach focuses on carefully curated networks, each designed to deliver unique value to its members and critically, to each other through structured initiatives, high trust interactions and thoughtfully deployed AI tools.
    </p>
  </div>
);

const Websites = () => (
  <section className="relative w-full pt-0 pb-[100px] px-[20px] overflow-hidden flex flex-col items-center">
    <style>{`
      .bf-frame { transition: transform 500ms cubic-bezier(.2,.7,.2,1), filter 500ms ease; }
      .bf-frame:hover { transform: translateY(-4px); filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.18)); }
      @media (prefers-reduced-motion: reduce) {
        .bf-frame, .bf-frame:hover { transform: none; transition: none; }
      }
    `}</style>

    <div className="w-full flex flex-col items-center relative z-10">
      {INTRO}
      <div className="flex w-full max-w-[1300px] flex-col gap-5">
        {BANNER_FRAMES.map(frame => (
          <BannerFrameView key={frame.id} frame={frame} />
        ))}
      </div>
    </div>
  </section>
);

export default Websites;
