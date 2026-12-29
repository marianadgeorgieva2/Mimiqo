import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import svgPaths from '../../imports/SelectScreen-1/svg-mnm68km39u';
import { motion } from 'motion/react';
import RestartDialog from '../components/RestartDialog';

export default function SelectScreen() {
  const navigate = useNavigate();
  const { gameState, setSelectedMode, resetGame } = useGame();
  const [showRestartDialog, setShowRestartDialog] = useState(false);

  const currentTeam = gameState.teams[gameState.currentTeamIndex];

  // Redirect to start if no teams
  useEffect(() => {
    if (gameState.teams.length === 0 || !currentTeam) {
      navigate('/start');
    }
  }, [gameState.teams.length, currentTeam, navigate]);

  const handleModeSelect = (mode: 'mimics' | 'drawing') => {
    setSelectedMode(mode);
    navigate('/word');
  };

  const handleScoreboardClick = () => {
    navigate('/scoring', { state: { fromScoreboard: true } });
  };

  const handleRestart = () => {
    resetGame();
    navigate('/start');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="backdrop-blur-[2px] bg-white overflow-clip relative rounded-[34px] h-screen w-screen max-w-[393px] mx-auto flex flex-col"
    >
      {/* Top bar with team name and scoreboard button */}
      <div className="border border-[#f2f2f2] border-solid h-[60px] mx-[20px] mt-[20px] rounded-[40px] relative flex-shrink-0">
        {/* Restart button */}
        <button
          onClick={() => setShowRestartDialog(true)}
          className="absolute border border-[#e0e0e0] border-solid left-[10px] overflow-clip rounded-[40px] size-[40px] top-[9px] hover:bg-[#f2f2f2] active:scale-90 transition-all duration-150 flex items-center justify-center"
        >
          <div className="size-[24px]">
            <svg className="size-full" fill="none" viewBox="0 0 24 24">
              <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" fill="#32B8A5" />
            </svg>
          </div>
        </button>

        <div className="-translate-x-1/2 absolute left-1/2 top-[12px] whitespace-nowrap">
          <p className="font-medium leading-[14px] text-[#b2b2b2] text-[12px] text-center">НА ХОД СА ОТБОР</p>
          <p className="font-bold leading-[normal] text-[16px] text-black text-center mt-1">{currentTeam?.name}</p>
        </div>

        {/* Scoreboard button */}
        <button
          onClick={handleScoreboardClick}
          className="absolute border border-[#e0e0e0] border-solid right-[10px] overflow-clip rounded-[40px] size-[40px] top-[9px] hover:bg-[#f2f2f2] active:scale-90 transition-all duration-150 flex items-center justify-center"
        >
          <div className="size-[24px]">
            <svg className="size-full" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p313c5e80} fill="#32B8A5" />
            </svg>
          </div>
        </button>
      </div>

      {/* Mode selection container */}
      <div className="border border-[#eee] border-solid mx-[20px] mt-[20px] mb-[40px] overflow-clip rounded-[20px] flex-1 relative">
        {/* Mimics option */}
        <button
          onClick={() => handleModeSelect('mimics')}
          className="absolute left-0 top-0 w-full h-[calc(50%-18px)] hover:bg-[#f9f9f9] active:scale-98 transition-all duration-150 flex flex-col items-center justify-center"
        >
          <div className="h-[114.863px] overflow-clip w-[108.571px] mb-4 relative">
            <div className="absolute inset-[35.01%_31.29%_3.87%_7.09%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.9025 70.2098">
                <path d={svgPaths.p29696c00} fill="#3DB6A4" />
              </svg>
            </div>
            <div className="absolute inset-[0_0_38.87%_38.38%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.9025 70.2127">
                <path d={svgPaths.p1d89f280} fill="#3DB6A4" />
              </svg>
            </div>
            <div className="absolute inset-[59.2%_71.82%_36.13%_12.85%]">
              <div className="absolute inset-[-26.71%_-7.84%_-11.06%_-7.83%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2454 7.3897">
                  <path d={svgPaths.p80d6380} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[59.2%_48.15%_36.13%_36.52%]">
              <div className="absolute inset-[-26.71%_-7.84%_-11.06%_-7.83%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.2454 7.3897">
                  <path d={svgPaths.p80d6380} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[76.12%_52.34%_14.42%_16.6%]">
              <div className="absolute inset-[-5.46%_-3.87%_-13.18%_-3.87%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36.3279 12.8939">
                  <path d={svgPaths.p153f7f50} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[2.74%_6.25%_36.13%_32.13%]">
              <div className="absolute inset-[-2.05%_-2.14%_-2.04%_-2.14%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.7677 73.0785">
                  <path d={svgPaths.p9c92200} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                  <path d={svgPaths.p86d7200} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                  <path d={svgPaths.p360f52a0} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                  <path d={svgPaths.p1e8ae6a0} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-[37.63%_37.06%_1.24%_1.32%]">
              <div className="absolute inset-[-2.05%_-2.14%_-2.04%_-2.14%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69.7677 73.0785">
                  <path d={svgPaths.p955c00} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.8652" />
                </svg>
              </div>
            </div>
          </div>
          <p className="font-bold leading-[normal] text-[12px] text-black tracking-[0.36px]">МИМИКИ</p>
        </button>

        {/* Separator */}
        <div className="absolute top-[50%] left-0 w-full px-[20px] -translate-y-1/2 h-[36px] flex items-center">
          <div className="flex items-center gap-[16px] w-full">
            <div className="flex-1 h-[1px] bg-[#f2f2f2]" />
            <p className="font-medium leading-[20px] text-[#b2b2b2] text-[12px] tracking-[0.36px]">ИЛИ</p>
            <div className="flex-1 h-[1px] bg-[#f2f2f2]" />
          </div>
        </div>

        {/* Drawing option */}
        <button
          onClick={() => handleModeSelect('drawing')}
          className="absolute left-0 bottom-0 w-full h-[calc(50%-18px)] hover:bg-[#f9f9f9] active:scale-98 transition-all duration-150 flex flex-col items-center justify-center"
        >
          <div className="h-[92px] w-[123px] overflow-clip mb-4 relative">
            <div className="absolute inset-[0_16.17%_7.66%_23.2%]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.5659 84.9492">
                <path d={svgPaths.p234e3c80} fill="#FECF0A" />
              </svg>
            </div>
            <div className="absolute inset-[5.91%_-0.32%_0.94%_12.47%]">
              <div className="absolute inset-[-1.57%_0_-1.57%_-1.24%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 109.398 88.3852">
                  <path d={svgPaths.p35945320} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d="M7.64851 35.4423V28.2265" stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d="M7.64851 48.5177V41.2749" stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d="M7.64851 60.4349V53.4903" stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p19091800} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p946a410} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.pb796400} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p10e54a00} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p1a7ab080} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p2f370c70} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p323cecc0} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p22d0f480} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p32515700} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p3cbe4500} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p1a01d300} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p253f9b00} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p1322b680} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                  <path d={svgPaths.p8609ec0} stroke="#010101" strokeMiterlimit="10" strokeWidth="2.68648" />
                </svg>
              </div>
            </div>
          </div>
          <p className="font-bold leading-[normal] text-[12px] text-black tracking-[0.36px]">РИСУВАНЕ</p>
        </button>
      </div>

      <RestartDialog
        isOpen={showRestartDialog}
        onRestart={handleRestart}
        onCancel={() => setShowRestartDialog(false)}
      />
    </motion.div>
  );
}