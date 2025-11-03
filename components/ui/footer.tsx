import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-[#030712] to-[#0D0F2D] overflow-hidden py-10 text-center">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.15)_0%,rgba(3,7,18,1)_60%)]"></div>

      {/* Footer illustration */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none opacity-30"
          src={FooterIllustration}
          width={1076}
          height={378}
          alt="Footer illustration"
        />
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-4 flex flex-col items-center">
        {/* Social Icons */}
        <div className="flex space-x-6 mb-4">
          {/* Twitter */}
          <a
            href="https://twitter.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300"
          >
            <svg
              className="w-7 h-7 fill-current"
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="m13.063 9 3.495 4.475L20.601 9h2.454l-5.359 5.931L24 23h-4.938l-3.866-4.893L10.771 23H8.316l5.735-6.342L8 9h5.063Zm-.74 1.347h-1.457l8.875 11.232h1.36l-8.778-11.232Z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/katic-digital/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300"
          >
            <svg
              className="w-7 h-7 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.27c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm13.5 11.27h-3v-5.6c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.7h-3v-10h2.88v1.37h.04c.4-.76 1.38-1.55 2.84-1.55 3.04 0 3.6 2.02 3.6 4.65v5.53z" />
            </svg>
          </a>

          {/* Instagram (replacing GitHub) */}
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-indigo-400 hover:text-indigo-300 transition-colors duration-300"
          >
            <svg
              className="w-7 h-7 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.246 2.427.415a4.92 4.92 0 0 1 1.775 1.153 4.92 4.92 0 0 1 1.153 1.775c.169.457.359 1.257.415 2.427.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.246 1.97-.415 2.427a4.92 4.92 0 0 1-1.153 1.775 4.92 4.92 0 0 1-1.775 1.153c-.457.169-1.257.359-2.427.415-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.246-2.427-.415a4.92 4.92 0 0 1-1.775-1.153 4.92 4.92 0 0 1-1.153-1.775c-.169-.457-.359-1.257-.415-2.427C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.056-1.17.246-1.97.415-2.427A4.92 4.92 0 0 1 3.801 2.948 4.92 4.92 0 0 1 5.576 1.795c.457-.169 1.257-.359 2.427-.415C8.27 1.175 8.65 1.163 11.854 1.163h.292ZM12 0C8.741 0 8.332.012 7.052.07 5.773.129 4.774.314 4.003.595a6.92 6.92 0 0 0-2.51 1.64A6.92 6.92 0 0 0 .595 4.003C.314 4.774.129 5.773.07 7.052.012 8.332 0 8.741 0 12c0 3.259.012 3.668.07 4.948.059 1.279.244 2.278.525 3.049a6.92 6.92 0 0 0 1.64 2.51 6.92 6.92 0 0 0 2.51 1.64c.771.281 1.77.466 3.049.525C8.332 23.988 8.741 24 12 24s3.668-.012 4.948-.07c1.279-.059 2.278-.244 3.049-.525a6.92 6.92 0 0 0 2.51-1.64 6.92 6.92 0 0 0 1.64-2.51c.281-.771.466-1.77.525-3.049C23.988 15.668 24 15.259 24 12c0-3.259-.012-3.668-.07-4.948-.059-1.279-.244-2.278-.525-3.049a6.92 6.92 0 0 0-1.64-2.51A6.92 6.92 0 0 0 19.997.595C19.226.314 18.227.129 16.948.07 15.668.012 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324A6.162 6.162 0 0 0 12 5.838Zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.2-11.918a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
            </svg>
          </a>
        </div>

        {/* Copyright */}
        <p className="text-indigo-200/70 text-sm">
          © {new Date().getFullYear()} Katic Digital. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
