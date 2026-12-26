export default function HeroVisual() {
  return (
    <div className="relative">
      <div
        className="
          relative
          h-[320px]
          overflow-hidden
          rounded-[30px]
          border
          border-white/10
          lg:h-[720px]
          lg:rounded-[38px]
        "
      >
        <img
          src="/images/hero-student.webp"
          srcSet="/images/hero-student-mobile.webp 800w, /images/hero-student.webp 1600w"
          sizes="(max-width: 1023px) 100vw, 600px"
          alt="UpEd Student"
          width={1600}
          height={900}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="
            h-full
            w-full
            object-cover
            object-center
            lg:absolute
            lg:inset-0
            lg:object-[74%_center]
          "
        />

        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-black/60 via-transparent to-transparent lg:block" />
      </div>
    </div>
  )
}
