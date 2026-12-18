import { SOCIAL_LINKS } from "@/constants/locations";
import { FaAppStore, FaGooglePlay, FaFacebook, FaTwitter, FaInstagram, FaPinterest, FaYoutube } from 'react-icons/fa'
const socialIcons = [
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaPinterest,
]
export default function Footer() {
  return (
    <footer className="bg-[#fefaf6] border-t border-red-100">
      <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-[#14532d] via-[#b91c1c] to-[#d97706]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        {/* Logo + Holiday Note */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <img
            src="/allcarepros-logo.png"
            alt="All Care Pros"
            className="h-10 sm:h-12 w-auto object-contain"
          />
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-bold text-[#991b1b] shadow-sm">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 text-[#166534]" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
            <span>Wishing you a warm &amp; joyful holiday season</span>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-start sm:text-left">
          {/* Homeowners */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Homeowners</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="/create-job" className="hover:text-[#1149C7]">
                  Create a job
                </a>
              </li>
              <li>
                <a href="/testimonials" className="hover:text-[#1149C7]">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="/how-it-works" className="hover:text-[#1149C7]">
                  How it works
                </a>
              </li>
              <li>
                <a href="/help" className="hover:text-[#1149C7]">
                  Help & FAQs
                </a>
              </li>
              <li>
                <a href="/user-agreement" className="hover:text-[#1149C7]">
                  User agreement
                </a>
              </li>
            </ul>
          </div>

          {/* Tradesperson */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Tradesperson</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a
                  href="/auth/register?role=TRADESPERSON"
                  className="hover:text-[#1149C7]"
                >
                  Sign up
                </a>
              </li>
              <li>
                <a href="/how-it-works" className="hover:text-[#1149C7]">
                  How it works
                </a>
              </li>
              <li>
                <a href="/help" className="hover:text-[#1149C7]">
                  Help & FAQs
                </a>
              </li>
              <li>
                <a href="/user-agreement" className="hover:text-[#1149C7]">
                  User agreement
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">All Care Pros</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="/about" className="hover:text-[#1149C7]">
                  About us
                </a>
              </li>
              <li>
                <a href="/contact-support" className="hover:text-[#1149C7]">
                  Contact Support
                </a>
              </li>
              <li>
                <a href="/careers" className="hover:text-[#1149C7]">
                  Careers
                </a>
              </li>
              <li>
                <a href="/partners" className="hover:text-[#1149C7]">
                  Partners
                </a>
              </li>
              <li>
                <a href="/affiliates" className="hover:text-[#1149C7]">
                  Affiliates
                </a>
              </li>
              <li>
                <a href="/legal" className="hover:text-[#1149C7]">
                  Legal
                </a>
              </li>
              <li>
                <a href="/data-deletion" className="hover:text-[#1149C7]">
                  Data Deletion Request
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="hover:text-[#1149C7]">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Apps + Social */}
          <div className="flex flex-col items-center sm:items-start">
            <h3 className="font-semibold text-gray-900 mb-4">
              Download our apps
            </h3>

            <div className="flex flex-col space-y-3 w-full max-w-[200px]">
              {/* App Store Badge */}
              <a
                href="https://apps.apple.com/us/app/allcarepros/id6761529453"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition-colors duration-200 w-full"
              >
                <FaAppStore className="text-white flex-shrink-0" style={{ fontSize: '28px' }} />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] text-gray-300">Available on the</span>
                  <span className="text-sm font-semibold">App Store</span>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="https://play.google.com/store/apps/details?id=com.allcarepros.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition-colors duration-200 w-full"
              >
                <FaGooglePlay className="text-white flex-shrink-0" style={{ fontSize: '26px' }} />
                <div className="flex flex-col leading-tight">
                  <span className="text-[10px] text-gray-300">Get it on</span>
                  <span className="text-sm font-semibold">Google Play</span>
                </div>
              </a>
            </div>

            {/* Social Icons */}
            <div className="mt-6">
              <h3 className="font-semibold text-gray-900 mb-3 text-center sm:text-left">
                Follow us
              </h3>
              <div className="flex gap-4 justify-center sm:justify-start">
                {Object.entries(SOCIAL_LINKS).map(([icon, item], index) => {
                  const Icon = socialIcons[index]
                  const link = item.link
                  return (
                    <a
                      key={index}
                      href={link}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-[#1149C7] hover:text-white transition"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 rounded-2xl bg-[#14532d] px-6 py-4 text-white shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-white/90 text-center sm:text-left">
            <p>© 2026 All Care Pros. All Rights Reserved</p>
            <p>
              Designed & Developed by{" "}
              <a
                href="https://flymediatech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#fde047] font-semibold hover:underline"
              >
                Fly Media Technology
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
