import Link from 'next/link';

export function CTABand() {
  return (
    <section className="cta-band">
      <div className="cta-band-tag">Begin Your Story</div>
      <div className="cta-band-h">Your Perfect Match Awaits</div>
      <p className="cta-band-sub">
        Join thousands of Reddy families who found lifelong happiness through us.
        <br />
        Registration is free and takes less than five minutes.
      </p>
      <div className="cta-band-btn-wrap">
        <Link href="/signup" className="cta-band-btn">Create Your Profile</Link>
      </div>
    </section>
  );
}
