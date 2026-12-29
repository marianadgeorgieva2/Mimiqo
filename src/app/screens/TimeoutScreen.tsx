import { useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import svgPaths from '../../imports/SelectScreen/svg-12da9w1drg';
import RestartDialog from '../components/RestartDialog';
import { motion } from 'motion/react';

export default function TimeoutScreen() {
  const navigate = useNavigate();
  const { gameState, updateScore, resetGame } = useGame();
  const [showRestartDialog, setShowRestartDialog] = useState(false);

  const currentTeam = gameState.teams[gameState.currentTeamIndex];

  // Redirect to start if no teams
  useEffect(() => {
    if (gameState.teams.length === 0 || !currentTeam) {
      navigate('/start');
    }
  }, [gameState.teams.length, currentTeam, navigate]);

  const handleCorrectAnswer = () => {
    if (!currentTeam) return;
    // Award point to the current team
    updateScore(currentTeam.id, 1);
    // Navigate to scoring screen
    navigate('/scoring');
  };

  const handleIncorrectAnswer = () => {
    // No points awarded, go to scoring
    navigate('/scoring');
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
      {/* Top bar with team name */}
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
          onClick={() => navigate('/scoring', { state: { fromScoreboard: true } })}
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
      <div className="flex-1 flex flex-col items-center justify-center px-[20px]">
        <p className="font-bold leading-[48px] text-[16px] text-black text-center tracking-[0.48px] mb-[20px]">УПС!</p>

        <div className="font-extrabold text-[36px] text-black text-center tracking-[1.08px] mb-[40px]">
          <p className="leading-[48px] mb-0">ВРЕМЕТО</p>
          <p className="leading-[48px]">ИЗТЕЧЕ</p>
        </div>

        <div className="font-medium text-[#a6a6a6] text-[12px] text-center tracking-[0.36px] max-w-[253px]">
          <p className="leading-[20px] mb-0">АКО НЕ СТЕ ПОЗНАЛИ ОСТАНАЛИТЕ</p>
          <p className="leading-[20px]">ОТБОРИ ИМАТ ПО ЕДИН ОПИТ ДА ГО НАПРАВЯТ</p>
        </div>
      </div>

      {/* Bottom buttons */}
      <div className="flex-shrink-0 mx-[20px] mb-[40px] space-y-[16px]">
        {/* "ВСЕ ПАК ПОЗНАХМЕ" button - gray */}
        <button
          onClick={handleCorrectAnswer}
          className="bg-[#f2f2f2] h-[52px] w-full rounded-[40px] hover:bg-[#e0e0e0] active:scale-98 transition-all duration-150 relative"
        >
          <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[220px]">
            <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-black tracking-[0.8px] whitespace-nowrap">
              ВСЕ ПАК ПОЗНАХМЕ
            </p>
          </div>
        </button>

        {/* "НЕ ПОЗНАХМЕ" button - teal */}
        <button
          onClick={handleIncorrectAnswer}
          className="bg-[#32b8a5] h-[52px] w-full rounded-[40px] shadow-[0px_8px_12px_0px_rgba(50,184,165,0.2)] hover:bg-[#2da594] active:scale-98 transition-all duration-150 relative"
        >
          <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
            <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[0.8px] whitespace-nowrap">
              НЕ ПОЗНАХМЕ
            </p>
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