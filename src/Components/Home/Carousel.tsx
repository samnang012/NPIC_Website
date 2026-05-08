export default function VideoHeroSection() {
  return (
    <section className="relative flex min-h-162.5 w-full items-center justify-center overflow-hidden px-4 py-16">
      {/* Background Image */}
      <img
        src="/img/download.png"
        alt="NPIC Lab Background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Video Box */}
      <div className="relative z-10 w-full max-w-4xl">
        <div className="aspect-video overflow-hidden bg-black shadow-2xl ring-1 ring-white/10">
          <iframe
            className="h-full w-full"
            src="https://www.youtube.com/embed/p8gnO5E-xGk?si=8QfgYZHVTDZ79w7G"
            title="NPIC Video Clip 2024"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
