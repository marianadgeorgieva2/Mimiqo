import { useNavigate } from 'react-router';
import { useGame } from '../context/GameContext';
import { getRandomWord } from '../data/gameData';
import { useEffect, useState } from 'react';
import svgPathsMimics from '../../imports/WordScreenDraw/svg-k0ladrfx2u';
import svgPathsDrawing from '../../imports/WordScreenMimics/svg-mffbolwt9w';
import RestartDialog from '../components/RestartDialog';
import { motion } from 'motion/react';

export default function WordScreen() {
  const navigate = useNavigate();
  const { gameState, setCurrentWord, resetGame } = useGame();
  const [showRestartDialog, setShowRestartDialog] = useState(false);
  
  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  const mode = gameState.selectedMode;

  useEffect(() => {
    if (gameState.teams.length === 0 || !currentTeam) {
      navigate('/start');
      return;
    }
    if (!mode) {
      navigate('/select');
      return;
    }
    // Generate random word when component mounts
    if (!gameState.currentWord) {
      const word = getRandomWord(mode, gameState.usedWords);
      setCurrentWord(word);
    }
  }, [gameState.teams.length, currentTeam, mode, gameState.currentWord, gameState.usedWords, navigate, setCurrentWord]);

  const handleStart = () => {
    navigate('/timer');
  };

  const handleScoreboardClick = () => {
    navigate('/scoring', { state: { fromScoreboard: true } });
  };

  const handleRestart = () => {
    resetGame();
    navigate('/start');
  };

  const isMimics = mode === 'mimics';
  const svgPaths = isMimics ? svgPathsMimics : svgPathsDrawing;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="backdrop-blur-[2px] bg-white overflow-clip relative rounded-[34px] h-screen w-screen max-w-[393px] mx-auto flex flex-col"
    >
      {/* Top bar */}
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

      {/* Content area */}
      <div className="flex-1 flex flex-col items-center justify-center px-[20px] relative">
        {isMimics ? (
        <div className="h-[49.724px] w-[47px] mb-[20px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47 49.7238">
            <g clipPath="url(#clip0_mimics)">
              <path d={svgPaths.p1656da00} fill="#3DB6A4" />
              <path d={svgPaths.pc3d4300} fill="#3DB6A4" />
              <path d={svgPaths.p27b6b2e0} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
              <path d={svgPaths.p3b994580} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
              <path d={svgPaths.p1d4ede00} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
              <g>
                <path d={svgPaths.p22682880} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
                <path d={svgPaths.p102723a0} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
                <path d={svgPaths.p339bf6b0} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
                <path d={svgPaths.pa1b0a40} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
              </g>
              <path d={svgPaths.p3a660f80} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.24033" />
            </g>
            <defs>
              <clipPath id="clip0_mimics">
                <rect fill="white" height="49.7238" width="47" />
              </clipPath>
            </defs>
          </svg>
        </div>
      ) : (
        <div className="h-[47.727px] w-[56px] mb-[20px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 47.7269">
            <g clipPath="url(#clip0_drawing)">
              <path d={svgPaths.p1783ca80} fill="#FECF0A" />
              <g>
                <path d={svgPaths.p1a528f80} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d="M3.9474 20.4048V16.6808" stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d="M3.9474 27.153V23.415" stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d="M3.9474 33.3034V29.7193" stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p58ec80} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p3b3ec100} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p36892700} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p90553c0} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p250e9200} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p3796ae00} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p2b46f000} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p1cc96000} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p38511900} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p1e9d6e00} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p2202e000} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.pf93f80} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.p66d4300} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
                <path d={svgPaths.pa847680} stroke="#010101" strokeMiterlimit="10" strokeWidth="1.38648" />
              </g>
            </g>
            <defs>
              <clipPath id="clip0_drawing">
                <rect fill="white" height="47.7269" width="56" />
              </clipPath>
            </defs>
          </svg>
        </div>
      )}

        {/* Instructions */}
        <div className="font-medium text-[#a6a6a6] text-[12px] text-center tracking-[0.36px] mb-[40px]">
          {isMimics ? (
            <>
              <p className="leading-[20px] mb-0">СТАНИ, РАЗКЪРШИ СЕ И ОБЯСНИ</p>
              <p className="leading-[20px]">С МИМИКИ:</p>
            </>
          ) : (
            <>
              <p className="leading-[20px] mb-0">ВЗЕМИ ПРАЗЕН ЛИСТ И МОЛИВ И</p>
              <p className="leading-[20px]">ОБЯСНИ С РИСУВАНЕ:</p>
            </>
          )}
        </div>

        {/* Word */}
        <div className="font-extrabold text-[36px] text-black text-center tracking-[1.08px]">
          {gameState.currentWord.split(' ').map((word, i) => (
            <p key={i} className="leading-[48px] mb-0">{word}</p>
          ))}
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={handleStart}
        className="bg-[#32b8a5] h-[52px] mx-[20px] mb-[40px] rounded-[40px] shadow-[0px_8px_12px_0px_rgba(50,184,165,0.2)] hover:bg-[#2da594] active:scale-98 transition-all duration-150 flex-shrink-0 relative"
      >
        <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
          <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[0.8px] whitespace-nowrap">СТАРТ</p>
        </div>
      </button>

      <RestartDialog
        isOpen={showRestartDialog}
        onRestart={handleRestart}
        onCancel={() => setShowRestartDialog(false)}
      />
    </motion.div>
  );
}