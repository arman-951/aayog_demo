import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FiPhoneCall } from "react-icons/fi";
import { GoHome } from "react-icons/go";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0f1221] to-[#060818] text-gray-300 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Get In Touch */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-6">
            Get In Touch
          </h3>

          <div className="space-y-3 text-sm leading-relaxed">
            <p className="flex gap-2">
              <GoHome className="mt-1 text-blue-400" />
              <span>
                <strong className="text-white">Registered Office:</strong><br />
                AAYOG FINANCE Pvt. Ltd.<br />
                201, Finance Tower<br />
                MG Road, Business Park<br />
                New Delhi - 110001
              </span>
            </p>

            <p className="flex gap-2">
              <GoHome className="mt-1 text-blue-400" />
              <span>
                <strong className="text-white">Corporate Office:</strong><br />
                Mumbai, Maharashtra
              </span>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 cursor-pointer transition"
                >
                  <Icon className="text-white text-sm" />
                </div>
              )
            )}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-6">
            Contact
          </h3>

          <div className="space-y-4 text-sm">
            <p className="flex items-center gap-2">
              <MdEmail className="text-blue-400" />
              support@aayogfinance.com
            </p>
            <p className="flex items-center gap-2">
              <FiPhoneCall className="text-blue-400" />
              +91 98765 43210
            </p>
            <p className="flex items-center gap-2">
              <FiPhoneCall className="text-blue-400" />
              +91 91234 56789
            </p>
          </div>
        </div>

        {/* About */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-6">
            About AAYOG FINANCE
          </h3>

          <p className="text-sm leading-relaxed">
            AAYOG FINANCE is a trusted financial services provider offering
            personalized loan and investment solutions. We focus on transparency,
            reliability, and customer satisfaction to help you achieve your
            financial goals.
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
        © 2026 AAYOG FINANCE. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
