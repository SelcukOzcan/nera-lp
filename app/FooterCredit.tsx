import Image from "next/image";

export default function FooterCredit() {
  return (
    <a
      className="footer-credit"
      href="https://optimect.com.tr/"
      target="_blank"
      rel="nofollow noopener noreferrer"
      aria-label="Tasarım ajansı web sitesi"
    >
      <span lang="en" data-nosnippet>DESIGNED BY</span>
      <Image
        src="https://optimect.com.tr/wp-content/uploads/2026/07/Optimect-Logo-Vertical-White-300x67.png"
        alt=""
        width="300"
        height="67"
        loading="lazy"
        aria-hidden="true"
        unoptimized
      />
    </a>
  );
}
