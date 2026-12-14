export function SocialPost({ wide = false, postUrl }: { wide?: boolean; postUrl: string }) {
  const postPath = postUrl.split("?")[0]?.replace(/\/$/, "");
  const embedUrl = `${postPath}/embed`;

  return (
    <article className={`social-post ${wide ? "social-post--wide" : ""}`}>
      <iframe
        className="social-post__embed"
        src={embedUrl}
        title="Alpha Omega Epsilon on Instagram"
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
      />
    </article>
  );
}
