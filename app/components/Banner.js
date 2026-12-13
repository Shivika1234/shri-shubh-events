// Inner-page hero banner with a background image and breadcrumb line.
export default function Banner({ title, crumb, image }) {
  return (
    <section className="banner">
      <div className="banner-bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="banner-content">
        <div className="ornament"><span>✦</span></div>
        <h1>{title}</h1>
        <div className="crumbs">Home &nbsp;·&nbsp; {crumb}</div>
      </div>
    </section>
  );
}
