import { useNavigate } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import svgPaths from '../../imports/TimerScreenActive/svg-csbo7e27x2';
import flagSvg from '../../imports/TimerScreenActive-1/svg-dz2zkazd0r';
import RestartDialog from '../components/RestartDialog';
import { motion } from 'motion/react';

export default function TimerScreen() {
  const navigate = useNavigate();
  const { gameState, updateScore, resetGame } = useGame();

  const [timeLeft, setTimeLeft] = useState(60);
  const [isPaused, setIsPaused] = useState(false);
  const [showWord, setShowWord] = useState(false);
  const [showRestartDialog, setShowRestartDialog] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentTeam = gameState.teams[gameState.currentTeamIndex];

  // Redirect if no teams or no word
  useEffect(() => {
    if (gameState.teams.length === 0 || !currentTeam) {
      navigate('/start');
    } else if (!gameState.currentWord) {
      navigate('/select');
    }
  }, [gameState.teams.length, currentTeam, gameState.currentWord, navigate]);

  useEffect(() => {
    if (isPaused || timeLeft <= 0) return;

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          navigate('/timeout');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPaused, timeLeft, navigate]);

  const handleCorrect = () => {
    if (!currentTeam) return;
    // Don't update score here - pass to scoring screen to animate
    navigate('/scoring', { state: { addPointToTeam: currentTeam.id } });
  };

  const handleResign = () => {
    // Player gives up, no points awarded
    navigate('/scoring');
  };

  const handleScoreboardClick = () => {
    navigate('/scoring', { state: { fromScoreboard: true } });
  };

  const handleRestart = () => {
    resetGame();
    navigate('/start');
  };

  const getCircleColor = () => {
    if (isPaused) return '#9E9E9E';
    if (timeLeft > 30) return '#32B8A5';
    if (timeLeft > 15) return '#FFB618';
    return '#F6494C';
  };

  const progress = (timeLeft / 60) * 100;
  const circumference = 2 * Math.PI * 147;
  const strokeDashoffset = -circumference * (1 - progress / 100);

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

      {/* Timer area */}
      <div className="flex-1 flex items-center justify-center px-[20px]">
        {/* Timer, word, and button group - centered vertically */}
        <div className="flex flex-col items-center gap-[80px]">
          {/* Circular timer */}
          <div className="relative w-[318px] aspect-square">
            <svg className="size-full -rotate-90" style={{ overflow: 'visible' }}>
              {/* Background circle */}
              <circle
                cx="50%"
                cy="50%"
                r="46.2%"
                fill="none"
                stroke="#F2F2F2"
                strokeWidth="7.5%"
              />
              {/* Progress circle */}
              <circle
                cx="50%"
                cy="50%"
                r="46.2%"
                fill="none"
                stroke={getCircleColor()}
                strokeWidth="7.5%"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  filter: `drop-shadow(0px 8px 12px ${getCircleColor()}33)`,
                  transition: isPaused ? 'stroke 0.3s ease' : 'stroke-dashoffset 1s linear, stroke 0.3s ease'
                }}
              />
            </svg>

            {/* "ВРЕМЕ" label - positioned above timer number */}
            <p className="absolute top-[32%] left-1/2 -translate-x-1/2 font-medium leading-[20px] text-[#a6a6a6] text-[12px] text-center tracking-[0.36px]">
              ВРЕМЕ
            </p>

            {/* Timer display - centered in circle */}
            <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold leading-[normal] text-[clamp(48px,15vw,96px)] text-black tracking-[0.03em]">
              {timeLeft}
            </p>

            {/* Pause/Resume indicator - positioned below timer number */}
            <div className="absolute bottom-[32%] left-1/2 -translate-x-1/2 flex gap-[4px] items-center">
              <div className="size-[20px]">
                <svg className="size-full" fill="none" viewBox="0 0 20 20">
                  <path
                    d={isPaused ? "M6.66667 15.8333V4.16667L15.8333 10L6.66667 15.8333Z" : svgPaths.p22848000}
                    fill="#32B8A5"
                  />
                </svg>
              </div>
              <p className="font-bold leading-[normal] text-[#32b8a5] text-[12px] tracking-[0.36px]">
                {isPaused ? 'ПРОДЪЛЖИ' : 'ПАУЗА'}
              </p>
            </div>

            {/* Clickable area for pause/resume */}
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="absolute inset-0"
            />
          </div>

          {/* Show word button and word display */}
          <div className="relative flex flex-col items-center">
            {/* Word display when holding button - 20px above button */}
            {showWord && (
              <p className="absolute bottom-[calc(100%+20px)] left-1/2 -translate-x-1/2 font-extrabold leading-[normal] text-[clamp(16px,5vw,20px)] text-black tracking-[0.03em] whitespace-nowrap">
                {gameState.currentWord}
              </p>
            )}

            <button
              onMouseDown={() => setShowWord(true)}
              onMouseUp={() => setShowWord(false)}
              onMouseLeave={() => setShowWord(false)}
              onTouchStart={() => setShowWord(true)}
              onTouchEnd={() => setShowWord(false)}
              className="bg-[#f2f2f2] h-[40px] rounded-[40px] px-[20px] hover:bg-[#e8e8e8] active:scale-95 transition-all duration-150 relative select-none"
            >
              <div className="flex gap-[4px] items-center justify-center h-full">
                <div className="size-[20px] flex-shrink-0">
                  <svg className="size-full" fill="none" viewBox="0 0 20 20">
                    <path d={svgPaths.p30623c00} fill="#5F6368" />
                  </svg>
                </div>
                <p className="font-bold leading-[normal] text-[12px] text-black tracking-[0.36px] whitespace-nowrap">
                  ВИЖ ДУМАТА
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom buttons area */}
      <div className="flex-shrink-0 relative mx-[20px] mb-[40px]">
        {/* Correct button */}
        <button
          onClick={handleCorrect}
          className="bg-[#32b8a5] h-[52px] w-full rounded-[40px] shadow-[0px_8px_12px_0px_rgba(50,184,165,0.2)] hover:bg-[#2da594] active:scale-98 transition-all duration-150 relative"
        >
          <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
            <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[0.8px] whitespace-nowrap">
              ПОЗНАХМЕ
            </p>
          </div>
        </button>

        {/* Resign button - small circular button with flag icon */}
        <button
          onClick={handleResign}
          className="absolute border border-[#e0e0e0] border-solid rounded-[40px] size-[40px] right-0 -top-[60px] hover:bg-[#f2f2f2] active:scale-90 transition-all duration-150 flex items-center justify-center"
        >
          <div className="size-[24px]">
            <svg className="size-full" fill="none" viewBox="0 0 24 24">
              <path d={flagSvg.p4ceb900} fill="black" />
            </svg>
          </div>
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