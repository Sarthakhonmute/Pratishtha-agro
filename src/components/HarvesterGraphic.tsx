import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';
import sugarcaneBg from '../assets/images/kartar_sugarcane_sch36.jpeg';
import kartar4000DlxImg from '../assets/images/kartar_4000_dlx.jpeg';
import kartar3500gImg from '../assets/images/kartar_3500g.jpeg';

interface HarvesterGraphicProps {
  activeType: 'combine-wheel' | 'combine-track' | 'sugarcane';
}

export const HarvesterGraphic: React.FC<HarvesterGraphicProps> = ({ activeType }) => {
  return (
    <div className="relative w-full max-w-[620px] mx-auto flex items-center justify-center select-none py-4">
      {/* Dynamic machine backdrop glow */}
      <div className="absolute inset-0 bg-radial from-theme-accent/25 via-theme-primary/15 to-transparent blur-2xl rounded-full scale-110"></div>

      {/* Main Machine Display Container */}
      <div className="relative z-10 w-full transition-all duration-500 transform hover:scale-[1.02]">
        {activeType === 'combine-wheel' && (
          <div className="relative flex flex-col items-center">
            {/* Cutout Image with Drop Shadow */}
            <div className="relative w-full rounded-3xl overflow-hidden border-2 border-theme-accent/40 shadow-2xl bg-black/5 backdrop-blur-xs">
              <img
                src={kartar4000DlxImg}
                alt="Kartar 4000 Multicrop Combine Harvester"
                referrerPolicy="no-referrer"
                className="w-full h-[340px] sm:h-[400px] object-cover object-center filter saturate-110 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-theme-dark/85 via-transparent to-black/20"></div>
              
              {/* Badge overlay on machine */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="bg-theme-dark/95 border border-theme-accent/50 text-white px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-theme-accent animate-pulse"></span>
                  Kartar 4000 • 133 HP Ashok Leyland • 4200 mm Cutter Bar
                </div>
                <span className="hidden sm:inline-block bg-theme-primary text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                  Kartar 4000 Wheel
                </span>
              </div>
            </div>
          </div>
        )}

        {activeType === 'combine-track' && (
          <div className="relative flex flex-col items-center">
            <div className="relative w-full rounded-3xl overflow-hidden border-2 border-theme-primary/60 shadow-2xl bg-black/5 backdrop-blur-xs">
              <img
                src={kartar3500gImg}
                alt="Kartar 3500 G Track Paddy Harvester"
                referrerPolicy="no-referrer"
                className="w-full h-[340px] sm:h-[400px] object-cover object-center filter saturate-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-theme-dark/85 via-transparent to-black/20"></div>
              
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="bg-theme-dark/95 border border-theme-primary text-white px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-theme-primary animate-pulse"></span>
                  Kartar 3500(G) • Ashok Leyland 76 PS • Track Drive
                </div>
                <span className="hidden sm:inline-block bg-theme-accent text-gray-900 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                  Kartar Track
                </span>
              </div>
            </div>
          </div>
        )}

        {activeType === 'sugarcane' && (
          <div className="relative flex flex-col items-center">
            <div className="relative w-full rounded-3xl overflow-hidden border-2 border-theme-accent/50 shadow-2xl bg-black/5 backdrop-blur-xs">
              <img
                src={sugarcaneBg}
                alt="Kartar Cane Cruiser Sugarcane Harvester"
                referrerPolicy="no-referrer"
                className="w-full h-[340px] sm:h-[400px] object-cover object-center filter saturate-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-theme-dark/85 via-transparent to-black/20"></div>
              
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="bg-theme-dark/95 border border-theme-accent/50 text-white px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-theme-accent animate-pulse"></span>
                  Kartar Cane Cruiser • 225 HP Ashok Leyland • 11 Feed Rollers
                </div>
                <span className="hidden sm:inline-block bg-theme-primary text-white text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-md">
                  Cane Cruiser
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Floating Top-Right Experience Badge */}
        <div className="absolute -top-4 -right-2 sm:-right-4 bg-white text-theme-heading p-3.5 rounded-2xl shadow-xl border border-theme-default flex items-center gap-3 backdrop-blur-sm z-20">
          <div className="w-10 h-10 bg-theme-primary-light rounded-xl flex items-center justify-center text-theme-primary">
            <Award className="w-5 h-5 text-theme-accent" />
          </div>
          <div>
            <div className="text-xl font-extrabold font-heading text-theme-heading leading-none">10+ Years</div>
            <div className="text-[10px] text-theme-muted uppercase tracking-wider font-bold mt-0.5">Authorised Trust</div>
          </div>
        </div>

        {/* Floating Bottom-Left Government Subsidy Badge */}
        <div className="absolute -bottom-4 -left-2 sm:-left-4 bg-theme-dark text-white px-4 py-2.5 rounded-2xl shadow-xl border border-theme-accent/40 flex items-center gap-2.5 z-20">
          <ShieldCheck className="w-5 h-5 text-theme-accent" />
          <div className="text-left">
            <div className="text-xs font-bold text-white leading-tight">SMAM & MahaDBT</div>
            <div className="text-[10px] text-theme-accent font-semibold">Subsidy Eligible</div>
          </div>
        </div>
      </div>
    </div>
  );
};
