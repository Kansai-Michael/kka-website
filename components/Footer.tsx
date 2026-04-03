import Link from "next/link";

const BADGE_IMG = "https://kansaikarategoldcoast.com.au/wp-content/uploads/sites/27/2025/02/KKA-Logo-Trans-background.png";

export default function Footer() {
  return (
    <footer className="bg-[#4A6DA0] text-white">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BADGE_IMG} alt="Kansai Karate Academy" className="w-20 mb-4" />
          <h3 className="text-[#FFB800] font-bold text-lg mb-2">Kansai Karate Academy</h3>
          <p className="text-white/60 text-sm leading-relaxed">
            Traditional Shitoryu Shukokai karate for families across Brisbane, established 1993 by Shihan Stephen Kelly.
          </p>
          <p className="text-white/60 text-sm mt-3">
            <a href="tel:0732790655" className="hover:text-[#FFB800] transition-colors">07 3279 0655</a>
            <br />
            <a href="mailto:admin@kansaikarate.com.au" className="hover:text-[#FFB800] transition-colors">admin@kansaikarate.com.au</a>
          </p>
        </div>

        {/* Locations */}
        <div>
          <h4 className="font-semibold mb-3 text-white/90">Our Locations</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li>
              <Link href="/sumner-park" className="hover:text-[#FFB800] transition-colors font-medium">Sumner Park (HQ)</Link>
              <p className="text-white/50 text-xs mt-0.5">Unit 5, 71 Jijaws St, Sumner Park QLD 4074</p>
            </li>
            <li>
              <Link href="/springfield" className="hover:text-[#FFB800] transition-colors font-medium">Springfield</Link>
              <p className="text-white/50 text-xs mt-0.5">Unit 13, 21 Technology Dr, Augustine Heights QLD 4300</p>
            </li>
            <li>
              <Link href="/moggill" className="hover:text-[#FFB800] transition-colors font-medium">Moggill</Link>
              <p className="text-white/50 text-xs mt-0.5">3407 Moggill Rd, Moggill QLD 4070</p>
            </li>
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h4 className="font-semibold mb-3 text-white/90">Programs</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li><Link href="/programs/cubs" className="hover:text-[#FFB800] transition-colors">Cubs (Ages 3–4)</Link></li>
            <li><Link href="/programs/little-lions" className="hover:text-[#FFB800] transition-colors">Little Lions (Ages 5–7)</Link></li>
            <li><Link href="/programs/juniors" className="hover:text-[#FFB800] transition-colors">Juniors (Ages 8–12)</Link></li>
            <li><Link href="/programs/teens" className="hover:text-[#FFB800] transition-colors">Teens Karate (13+)</Link></li>
            <li><Link href="/programs/adults" className="hover:text-[#FFB800] transition-colors">Adult Karate</Link></li>
          </ul>
        </div>

        {/* Social / Other Locations */}
        <div>
          <h4 className="font-semibold mb-3 text-white/90">Follow Us</h4>
          <ul className="space-y-2 text-sm text-white/60 mb-6">
            <li>
              <a href="https://www.facebook.com/kansaikarateacademy" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/kansaikarateacademy" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://x.com/kansaikarate" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Twitter / X
              </a>
            </li>
          </ul>
          <h4 className="font-semibold mb-3 text-white/90">Other Kansai Karate Locations</h4>
          <ul className="space-y-2 text-sm text-white/60">
            <li>
              <a href="https://kansaikarategoldcoast.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Gold Coast (Upper Coomera)
              </a>
            </li>
            <li>
              <a href="https://kansaikaratewillawong.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Willawong
              </a>
            </li>
            <li>
              <a href="https://kansaikaratetarragindi.com.au" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Tarragindi
              </a>
            </li>
            <li>
              <a href="https://www.karateclayfield.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFB800] transition-colors">
                Clayfield
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40">
        <p>© {new Date().getFullYear()} Kansai Karate Academy. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-white/70">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white/70">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
