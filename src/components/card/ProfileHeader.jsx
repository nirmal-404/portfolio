import React from 'react';

export default function ProfileHeader({ identity }) {
  return (
    <header className="relative text-center">
      {/* Subtle cyan radial ambient glow behind emblem */}
      <div
        className="pointer-events-none absolute left-1/2 top-2 h-28 w-28 -translate-x-1/2 rounded-full bg-[#08C5EE]/20 blur-2xl"
        aria-hidden="true"
      />

      {/* NP Monogram or Optional Profile Photo */}
      <div className="relative mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl border border-[#08C5EE]/50 bg-gradient-to-br from-[#0875F5]/25 via-[#030D20] to-[#08C5EE]/20 p-1 shadow-[0_0_32px_rgba(8,197,238,0.22),inset_0_1px_0_rgba(247,249,252,0.18)]">
        {identity.profileImage ? (
          <img
            src={identity.profileImage}
            alt={identity.fullName}
            className="h-full w-full rounded-[20px] object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-[20px] bg-[#030D20]/90">
            <span className="font-mono text-3xl font-bold tracking-tight bg-gradient-to-r from-[#0875F5] via-[#08C5EE] to-[#F7F9FC] bg-clip-text text-transparent">
              {identity.monogram}
            </span>
          </div>
        )}
      </div>

      {/* Name */}
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F7F9FC]">
        {identity.firstName}{' '}
        <span className="bg-gradient-to-r from-[#0875F5] to-[#08C5EE] bg-clip-text text-transparent">
          {identity.lastName}
        </span>
      </h1>

      {/* Professional Title */}
      <p className="mt-2.5 inline-flex items-center justify-center rounded-full border border-[#08C5EE]/30 bg-[#08C5EE]/10 px-3.5 py-1 text-xs sm:text-sm font-medium text-[#08C5EE]">
        {identity.title}
      </p>

      {/* Short Introduction */}
      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#AFC1D6] max-w-md mx-auto">
        {identity.tagline}
      </p>
    </header>
  );
}
