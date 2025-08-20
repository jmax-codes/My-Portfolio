"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      {/* Background */}
      <Image
        src="/images/heroProfile.png"
        alt="Hero Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
        {/* Hi and I’m in absolute positions */}
        <div className="relative w-full max-w-screen-xl h-[80px] md:h-[100px] mb-2 md:mb-4 absolute mt-60"></div>

        {/* Description */}
        <div className="flex flex-col items-center mt-60">
          <br />
          <p className="text-[20px] md:text-[35px] font-medium text-left leading-relaxed pl-2 md:pl-1">
            I’m a Software Engineer.
          </p>
          <p className="text-[14px] md:text-[28px] mt-2 max-w-xl text-left leading-relaxed pl-1 md:pl-12">
            I build scalable, high-performance{" "}
            <br className="hidden md:block" />
            web solutions that bring ideas to life.
          </p>
        </div>
      </div>
    </section>
  );
}
