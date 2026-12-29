import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from '../../imports/SplashScreen/svg-8ku2wwa8nc';
import { motion } from 'motion/react';

function Group() {
  return (
    <div className="absolute inset-[0_11.23%_31.15%_7.74%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 164.5 164.546">
        <g id="Group">
          <path d={svgPaths.p11fbe000} fill="white" id="Vector" />
          <path d={svgPaths.p1a85c900} fill="white" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.pcea3380} fill="white" fillRule="evenodd" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[82.09%_12.54%_0_12.54%]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 152.072 42.806">
        <g id="Group">
          <path d={svgPaths.p1d63f400} fill="#043931" id="Vector" />
          <path d={svgPaths.p3bc63580} fill="#043931" id="Vector_2" />
          <path d={svgPaths.paf49900} fill="#043931" id="Vector_3" />
          <path d={svgPaths.p3aaa3b00} fill="#043931" id="Vector_4" />
          <path d={svgPaths.p29bac600} fill="#043931" id="Vector_5" />
          <path d={svgPaths.p38196880} fill="#043931" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Logo() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[239px] left-1/2 overflow-clip top-[calc(50%-89.5px)] w-[203px]" data-name="uuid-e3c37af1-0658-4f2f-a7b5-80b16d19a4b4">
      <Group />
      <Group1 />
    </div>
  );
}

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const hasSeenIntro = localStorage.getItem('hasSeenIntro');

    const timer = setTimeout(() => {
      if (hasSeenIntro === 'true') {
        navigate('/start');
      } else {
        navigate('/intro1');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="backdrop-blur-[2px] bg-[#32b8a5] overflow-clip relative rounded-[34px] h-screen w-screen max-w-[393px] mx-auto"
      data-name="Splash Screen"
    >
      <Logo />
    </motion.div>
  );
}
