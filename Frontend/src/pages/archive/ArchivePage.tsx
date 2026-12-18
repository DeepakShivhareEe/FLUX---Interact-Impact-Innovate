import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, Linkedin, Mail, Archive as ArchiveIcon } from 'lucide-react';
import { archiveMembers, type ArchiveMember } from './archiveData';
import { triggerRouteTransition } from '@/lib/routeTransition';
import campusBuildingImg from '@/assets/images/mmmut_building_pass.jpg';

const PLACEHOLDER_AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">' +
      '<rect width="100%" height="100%" fill="#111111"/>' +
      '<circle cx="200" cy="180" r="68" fill="#262626"/>' +
      '<path d="M80 440 C80 340 135 290 200 290 C265 290 320 340 320 440 Z" fill="#262626"/>' +
    '</svg>'
  );

const ArchiveProfileCard: React.FC<{ member: ArchiveMember }> = ({ member }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c0c0c] shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-all duration-300 hover:border-white/30 hover:shadow-[0_28px_90px_rgba(0,0,0,0.8),0_0_40px_rgba(255,255,255,0.06)]">
      {/* Subtle top sheen */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 md:grid-cols-[minmax(280px,360px)_1fr]">
        {/* Portrait Column */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#111111] md:aspect-auto md:min-h-[420px]">
          <img
            src={imgError || !member.image ? PLACEHOLDER_AVATAR : member.image}
            alt={`${member.name} — ${member.role}`}
            loading="eager"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            style={{ objectPosition: member.imagePosition || 'center 15%' }}
          />
          {/* Edge fade into card background */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-black/20 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#0c0c0c]"
            aria-hidden="true"
          />
          {/* Subtle corner badge on image */}
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">
              {member.tenure}
            </span>
          </div>
        </div>

        {/* Details Column */}
        <div className="relative flex flex-col justify-between p-6 sm:p-8 md:p-10">
          <div>
            {/* Role Marker */}
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span className="inline-flex h-2.5 w-2 items-center justify-between" aria-hidden="true">
                <span className="h-full w-[1.5px] bg-white/80" />
                <span className="h-full w-[1.5px] bg-white/80" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75 sm:text-xs">
                {member.role}
              </span>
            </div>

            {/* Name */}
            <h2
              className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', lineHeight: 1.1 }}
            >
              {member.name}
              <span className="text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]">.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-[15px]">
              Served as President of FLUX for the {member.tenure} tenure, leading the society&apos;s research, innovation, and technical community initiatives at MMMUT Gorakhpur.
            </p>

            {/* Metadata Grid */}
            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Branch
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">{member.branch}</dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Batch
                </dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <GraduationCap className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
                  <span>{member.batch}</span>
                </dd>
              </div>
              <div className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 sm:col-span-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Tenure
                </dt>
                <dd className="mt-1 text-sm font-semibold text-white">{member.tenure}</dd>
              </div>
            </dl>

            {/* Direct Contact Details */}
            {member.email && (
              <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
                <Mail className="h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Email
                </span>
                <a
                  href={`mailto:${member.email}`}
                  className="ml-auto break-all text-xs font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline sm:text-sm"
                >
                  {member.email}
                </a>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:flex-wrap">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-black shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-[#e6e6e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn Profile</span>
                <span className="text-xs leading-none" aria-hidden="true">↗</span>
              </a>
            )}
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-white transition-all duration-200 hover:border-white/35 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

interface ArchivePageProps {
  isMobile?: boolean;
}

const ArchivePage: React.FC<ArchivePageProps> = () => {
  const navigate = useNavigate();

  const handleTeamNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    triggerRouteTransition('/team');
    setTimeout(() => {
      navigate('/team');
    }, 30);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020202] text-white pb-24">
      {/* ── Hero Header ───────────────────────────────────────────────────── */}
      <section className="relative flex w-full items-center justify-center overflow-hidden bg-[#060606] px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
        {/* Subtle campus-building backdrop matching TeamHero */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 top-0 select-none overflow-hidden"
          style={{
            width: 'clamp(260px, 45vw, 680px)',
            maskImage: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)',
          }}
          aria-hidden="true"
        >
          <img
            src={campusBuildingImg}
            alt=""
            className="h-full w-full object-cover object-left opacity-20 brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/30 to-[#060606]/85" />
        </div>

        {/* Fine monochrome grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-3 opacity-80">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-white/40 sm:w-14" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:text-xs">
              FLUX ARCHIVE
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-white/40 sm:w-14" />
          </div>

          {/* Heading */}
          <h1
            className="mb-5 text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif', lineHeight: 1.05 }}
          >
            Archive
            <span className="text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.65)]">.</span>
          </h1>

          <p className="max-w-2xl text-sm font-light leading-relaxed text-neutral-400 sm:text-lg">
            Honoring the alumni and past leaders whose vision and dedication built the foundation of FLUX at MMMUT Gorakhpur.
          </p>

          {/* Summary Chip */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-3 backdrop-blur-sm">
            <ArchiveIcon className="h-4 w-4 text-white/60" aria-hidden="true" />
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold leading-tight text-white">Alumni Leadership</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                {archiveMembers.length} Archived {archiveMembers.length === 1 ? 'Record' : 'Records'}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom hairline divider */}
        <div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.22) 30%, rgba(255, 255, 255, 0.22) 70%, transparent 100%)',
          }}
          aria-hidden="true"
        />
      </section>

      {/* ── Past Leadership Section ───────────────────────────────────────── */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 pt-14 sm:px-6 sm:pt-20">
        <div className="mb-10 text-center sm:mb-12">
          <div className="mb-3 inline-flex items-center gap-3">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-white/40" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-white/55">
              Alumni
            </span>
            <div className="h-px w-8 bg-gradient-to-l from-transparent to-white/40" />
          </div>
          <h2
            className="text-2xl font-bold text-white sm:text-3xl md:text-4xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            Past Leadership
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        </div>

        <div className="flex flex-col gap-8">
          {archiveMembers.map((member) => (
            <ArchiveProfileCard key={member.id} member={member} />
          ))}
        </div>

        {/* ── Link to Current Team ────────────────────────────────────────── */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center sm:flex-row sm:p-8 sm:text-left">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
              Present Tenure
            </p>
            <h3
              className="mt-1.5 text-lg font-bold text-white sm:text-xl"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              Looking for our current student committee?
            </h3>
            <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
              Explore the active team driving FLUX&apos;s wings, events, and research initiatives.
            </p>
          </div>
          <Link
            to="/team"
            onClick={handleTeamNav}
            className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-all duration-200 hover:bg-[#e6e6e6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <span>Meet the Team</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ArchivePage;
