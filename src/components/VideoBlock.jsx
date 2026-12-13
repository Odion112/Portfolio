function VideoBlock({ label, src, poster, alt, className = "" }) {
  return (
    <figure className={`mt-12 ${className}`}>
      {label && (
        <figcaption className="mb-4 font-rothek text-xs font-normal uppercase tracking-wider text-[#8A8A8A]">
          {label}
        </figcaption>
      )}
      <video
        src={src}
        poster={poster}
        aria-label={alt}
        controls
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="h-auto w-full object-cover"
      />
    </figure>
  );
}

export default VideoBlock;