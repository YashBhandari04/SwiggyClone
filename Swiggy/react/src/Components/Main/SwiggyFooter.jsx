import React from "react";
import { Link } from "react-router-dom";

const SwiggyFooter = () => {
  return (
    <footer className="px-4 py-10 text-gray-800 bg-gray-100">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="col-span-1">
            <img
              src="https://media-assets.swiggy.com/portal/testing/seo-home/Group.svg"
              alt="Swiggy Logo"
              className="mb-4 w-28"
            />
            <p className="text-sm">© 2025 Swiggy Limited</p>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Company</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="#" className="hover:text-orange-500">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Swiggy Corporate
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Team
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Swiggy One
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Swiggy Instamart
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Swiggy Dineout
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Swiggy Genie
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Minis
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Pyng
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-2 font-semibold">Contact us</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Help & Support
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Role With Us
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h3 className="mb-2 font-semibold">Legal</h3>
              <ul className="space-y-1 text-sm">
                <li>
                  <Link to="#" className="hover:text-orange-500">
                    Terms & Conditions
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500">
                    Cookie Policy
                  </Link>
                </li>
                <li>
                  <Link to="#" className="hover:text-orange-500">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Available in:</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Bangalore
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Gurgaon
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Hyderabad
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Delhi
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Mumbai
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Pune
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  685 cities
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Life at Swiggy</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Explore With Swiggy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Swiggy News
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-orange-500">
                  Snookables
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h3 className="mb-2 font-semibold">Social Links</h3>
              <div className="flex flex-wrap gap-3">
                <img
                  src="https://media-assets.swiggy.com/portal/testing/seo-home/Linkedin.svg"
                  alt="LinkedIn"
                  className="w-6 h-6"
                />
                <img
                  src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-instagram.svg"
                  alt="Instagram"
                  className="w-6 h-6"
                />
                <img
                  src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-facebook.svg"
                  alt="Facebook"
                  className="w-6 h-6"
                />
                <img
                  src="https://media-assets.swiggy.com/portal/testing/seo-home/icon-pinterest.svg"
                  alt="Pinterest"
                  className="w-6 h-6"
                />
                <img
                  src="https://media-assets.swiggy.com/portal/testing/seo-home/Twitter.svg"
                  alt="Twitter"
                  className="w-6 h-6"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 mt-10 border-t border-gray-300">
          <p className="mb-6 text-xl font-bold text-center">
            For better experience, download the Swiggy app now
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
            <img
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_lg30tv"
              alt="App Store"
              className="w-48"
            />
            <img
              src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_zixjxl"
              alt="Google Play"
              className="w-48"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SwiggyFooter;
