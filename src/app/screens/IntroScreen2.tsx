import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from '../../imports/IntroScreen4/svg-ecdmj55t5c';
import { motion } from 'motion/react';

function Character() {
  return (
    <div className="relative w-full aspect-[273/273]">
      <div className="absolute inset-[97.07%_0_0_0]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 273 8">
          <path d={svgPaths.p280ff200} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[8.16%_4.51%_6.11%_9.44%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 234.922 234.031">
          <path d={svgPaths.p22dd9880} fill="#FECF0A" />
        </svg>
      </div>
      <div className="absolute inset-[-8.26%_40.15%_0.67%_18.03%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 114.167 293.726">
          <g>
            <path d={svgPaths.p36c45240} fill="#043931" />
            <path d={svgPaths.p2d56f00} fill="#043931" />
            <path d={svgPaths.p32e20af2} fill="#043931" />
            <path d={svgPaths.p13e68180} fill="#043931" />
            <path d={svgPaths.p2c93da00} fill="white" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[86.65%_42.82%_1.62%_51.16%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.44 32.0261">
          <path d={svgPaths.p26c9c00} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[51.12%_28.77%_6.31%_49.82%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 58.4533 116.209">
          <path d={svgPaths.p10f21a00} fill="#043931" />
        </svg>
      </div>
      <div className="absolute inset-[23.97%_42.82%_63.62%_38.78%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50.2333 33.8562">
          <path d={svgPaths.p3eeb5280} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[45.42%_25.76%_42.51%_62.2%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32.88 32.9412">
          <path d={svgPaths.p26175b00} fill="#043931" />
        </svg>
      </div>
      <div className="absolute inset-[45.42%_29.78%_44.18%_61.19%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.66 28.366">
          <path d="M0 28.366V0H24.66" fill="#043931" />
        </svg>
      </div>
      <div className="absolute inset-[35.7%_10.71%_50.22%_76.58%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.7067 38.4314">
          <path d={svgPaths.p383fe780} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[45.76%_7.03%_50.22%_84.95%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.92 10.9804">
          <path d={svgPaths.p207f49f0} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[3.75%_7.92%_48.46%_51.23%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 111.534 130.479">
          <g>
            <path d={svgPaths.p3cf9a00} fill="white" />
            <path d={svgPaths.p1b6e5d00} fill="white" />
            <path d={svgPaths.pafc0500} fill="#209988" />
            <path d={svgPaths.p2cacd40} fill="#043931" />
            <path d={svgPaths.p27a59880} fill="#043931" />
            <path d={svgPaths.pe611680} fill="#209988" />
          </g>
        </svg>
      </div>
      <div className="absolute inset-[86.99%_18.74%_2.29%_74.24%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.18 29.281">
          <path d={svgPaths.p4992f00} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[53.13%_17.73%_5.97%_62.86%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52.9733 111.634">
          <path d={svgPaths.p3fb96e00} fill="#043931" />
        </svg>
      </div>
      <div className="absolute inset-[19.28%_54.2%_79.71%_35.43%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.3133 2.7451">
          <path d={svgPaths.p3b28fd80} fill="#043931" />
        </svg>
      </div>
      <div className="absolute inset-[17.94%_57.54%_74.35%_38.78%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.0467 21.0458">
          <path d={svgPaths.p3599100} fill="#209988" />
        </svg>
      </div>
      <div className="absolute inset-[30.34%_34.46%_62.95%_58.52%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.18 18.3007">
          <path d={svgPaths.p2296a700} fill="white" />
        </svg>
      </div>
      <div className="absolute inset-[94.7%_17.4%_0.95%_69.89%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.7067 11.8954">
          <path d={svgPaths.p10725a80} fill="#043931" />
        </svg>
      </div>
      <div className="absolute inset-[94.7%_43.16%_0.95%_44.13%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.7067 11.8954">
          <path d={svgPaths.p21649f80} fill="#043931" />
        </svg>
      </div>
    </div>
  );
}

function Indicator() {
  return (
    <div className="flex gap-[8px] items-center rotate-180 mb-4">
      <div className="bg-white h-[8px] rounded-[10px] shrink-0 w-[40px]" />
      <div className="bg-[#148373] rounded-[10px] shrink-0 size-[8px]" />
    </div>
  );
}

export default function IntroScreen2() {
  const navigate = useNavigate();
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchEnd - touchStart > 50) {
      // Swiped right
      navigate('/intro1');
    }
  };

  const handleStart = () => {
    localStorage.setItem('hasSeenIntro', 'true');
    navigate('/start');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="bg-[#32b8a5] overflow-hidden rounded-[34px] w-full mx-auto flex flex-col items-center pt-[40px]"
      style={{ height: 'calc(100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom))' }}
      data-name="Intro Screen 2"
    >
      <Indicator />

      <div className="flex-1 flex flex-col items-center justify-center w-full min-h-0 px-[20px]">
        <div className="w-full max-w-[250px]">
          <Character />
        </div>
        <div className="font-medium text-[15px] sm:text-[18px] text-center text-white tracking-[0.54px] w-full max-w-[337px] mt-[56px]">
          <p className="leading-[24px] sm:leading-[28px]">
            Ако отборът, който е на ход не успее да познае фразата преди да изтече времето, останалите отбори имат по един шанс да я отгатнат.
          </p>
        </div>
      </div>

      <button
        onClick={handleStart}
        className="bg-white drop-shadow-[0px_8px_6px_rgba(50,184,165,0.2)] h-[52px] rounded-[40px] w-full max-w-[353px] mx-[20px] mb-[40px] hover:bg-[#f5f5f5] active:scale-98 transition-all duration-150 flex items-center justify-center flex-shrink-0"
      >
        <p className="font-extrabold leading-[normal] text-[#043931] text-[16px] tracking-[0.8px] whitespace-nowrap">НАЧАЛО</p>
      </button>
    </motion.div>
  );
}
