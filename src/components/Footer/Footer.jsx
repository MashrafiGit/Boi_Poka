import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#13131308] text-[#131313CC] py-16 mt-20 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Section */}
          <div className="flex flex-col gap-4 md:ms-[20%]">
            <h2 className="text-3xl font-medium text-[#131313]">Boi Poka</h2>
            <p className="text-base leading-7 max-w-xs">
              Discover a world of stories, track your reading journey, and find
              your next favorite book with Boi Poka.
            </p>
          </div>

          {/* Services Section */}
          <div className="md:mx-auto">
            <h6 className="text-lg font-medium text-[#131313] mb-6 uppercase tracking-wider">
              Services
            </h6>
            <div className="flex flex-col gap-4 text-base">
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Branding
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Design
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Marketing
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Advertisement
              </a>
            </div>
          </div>

          {/* Company Section */}
          <div className="md:mx-auto">
            <h6 className="text-lg font-medium text-[#131313] mb-6 uppercase tracking-wider">
              Company
            </h6>
            <div className="flex flex-col gap-4 text-base">
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                About us
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Contact
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Jobs
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Press kit
              </a>
            </div>
          </div>

          {/* Legal Section */}
          <div className="md:mx-auto">
            <h6 className="text-lg font-medium text-[#131313] mb-6 uppercase tracking-wider">
              Legal
            </h6>
            <div className="flex flex-col gap-4 text-base">
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Terms of use
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Privacy policy
              </a>
              <a className="link link-hover hover:text-[#23BE0A] transition-colors">
                Cookie policy
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer Area */}
        <div className="border-t border-gray-200 mt-16 pt-8 text-center text-sm text-[#13131399]">
          <p>
            © {new Date().getFullYear()} Boi Poka. All rights reserved by
            Abdullah Al Noman.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
