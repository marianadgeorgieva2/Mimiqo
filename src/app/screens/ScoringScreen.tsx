import { useNavigate, useLocation } from 'react-router';
import { useEffect, useState, useRef } from 'react';
import { useGame } from '../context/GameContext';
import confetti from 'canvas-confetti';
import svgPaths from '../../imports/ScoringScreenTwoTeams/svg-fk44xldrmr';
import { motion, useSpring, useTransform } from 'motion/react';

interface TeamCardProps {
  team: {
    id: string;
    name: string;
    score: number;
  };
  onIncrement: () => void;
  onDecrement: () => void;
  isWinner: boolean;
  rank: number;
  isFlexGrow: boolean;
}

function TeamCard({ team, onIncrement, onDecrement, isWinner, rank, isFlexGrow }: TeamCardProps) {
  const prevScoreRef = useRef(team.score);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  // Create animated value for score
  const springScore = useSpring(team.score, {
    duration: 800,
    bounce: 0.25,
  });

  const displayScore = useTransform(springScore, (latest) => Math.round(latest));

  // Update spring value when score changes
  useEffect(() => {
    if (prevScoreRef.current !== team.score) {
      setShouldAnimate(true);
      springScore.set(team.score);
      prevScoreRef.current = team.score;

      // Reset animation flag after animation completes
      const timer = setTimeout(() => setShouldAnimate(false), 800);
      return () => clearTimeout(timer);
    }
  }, [team.score, springScore]);

  return (
    <div className={`relative w-full ${isFlexGrow ? 'h-full' : ''}`}>
      {isWinner && (
        <div className="absolute left-[8px] size-[24px] top-[8px] z-10">
          <svg className="size-full" fill="none" viewBox="0 0 24 24">
            <path d={svgPaths.pde9e900} fill="#32B8A5" />
          </svg>
        </div>
      )}

      <div className={`flex flex-col items-center justify-center ${isFlexGrow ? 'h-full py-[16px]' : 'py-[32px]'}`}>
        <div className="flex items-center gap-[37px] mb-[12px]">
          <button
            onClick={onDecrement}
            className="size-[24px] flex items-center justify-center hover:opacity-70 active:scale-90 transition-all duration-150 flex-shrink-0"
          >
            <svg className="size-full" fill="none" viewBox="0 0 24 24">
              <path d="M5 13V11H19V13H5Z" fill="#32B8A5" />
            </svg>
          </button>

          <motion.p
            className="font-bold leading-[normal] text-[80px] text-black tracking-[2.4px] whitespace-nowrap w-[160px] text-center"
            animate={shouldAnimate ? { scale: [1, 1.15, 1] } : {}}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <motion.span>{displayScore}</motion.span>
          </motion.p>

          <button
            onClick={onIncrement}
            className="size-[24px] flex items-center justify-center hover:opacity-70 active:scale-90 transition-all duration-150 flex-shrink-0"
          >
            <svg className="size-full" fill="none" viewBox="0 0 24 24">
              <path d={svgPaths.p2a6e0600} fill="#32B8A5" />
            </svg>
          </button>
        </div>

        <div className="text-center">
          <p className="font-medium leading-[16px] text-[#b2b2b2] text-[12px]">
            ОТБОР
          </p>
          <p className="font-bold leading-[normal] text-[16px] text-black">
            {team.name}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ScoringScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const { gameState, updateScore, nextTurn, resetGame } = useGame();

  const isFromScoreboard = location.state?.fromScoreboard;
  const addPointToTeam = location.state?.addPointToTeam;
  const [winner, setWinner] = useState<string | null>(null);
  const [hasAddedPoint, setHasAddedPoint] = useState(false);

  // Don't sort teams - keep original order
  const teams = gameState.teams;

  // Redirect to start if no teams
  useEffect(() => {
    if (gameState.teams.length === 0) {
      navigate('/start');
    }
  }, [gameState.teams.length, navigate]);

  // Add point after screen is visible (delayed for animation)
  useEffect(() => {
    if (addPointToTeam && !hasAddedPoint) {
      const timer = setTimeout(() => {
        updateScore(addPointToTeam, 1);
        setHasAddedPoint(true);
      }, 300); // Delay to let user see the screen first

      return () => clearTimeout(timer);
    }
  }, [addPointToTeam, hasAddedPoint, updateScore]);

  useEffect(() => {
    const winningTeam = gameState.teams.find(team => team.score >= gameState.pointsToWin);
    if (winningTeam && !winner) {
      setWinner(winningTeam.name);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [gameState.teams, gameState.pointsToWin, winner]);

  const handleContinue = () => {
    if (winner) {
      resetGame();
      navigate('/start');
    } else {
      nextTurn();
      navigate('/select');
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Find the team with highest score for winner display
  const highestScore = teams.length > 0 ? Math.max(...teams.map(t => t.score)) : 0;
  const teamsWithHighestScore = teams.filter(t => t.score === highestScore);
  const isTied = teamsWithHighestScore.length > 1;

  const buttonText = winner ? 'НОВА ИГРА' : (isFromScoreboard ? 'ОБРАТНО' : 'ПРОДЪЛЖИ');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="backdrop-blur-[2px] bg-white overflow-clip relative rounded-[34px] h-screen w-screen max-w-[393px] mx-auto flex flex-col"
    >
      {/* Teams display */}
      <div className="flex-1 mx-[20px] my-[20px] flex flex-col gap-[20px] min-h-0">
        {teams.map((team, index) => (
          <div key={team.id} className="flex-1 min-h-0 bg-white border border-[#f2f2f2] border-solid rounded-[16px]">
            <TeamCard
              team={team}
              onIncrement={() => updateScore(team.id, 1)}
              onDecrement={() => updateScore(team.id, -1)}
              isWinner={team.score === highestScore && team.score > 0 && !isTied}
              rank={index + 1}
              isFlexGrow={true}
            />
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        onClick={isFromScoreboard ? handleBack : handleContinue}
        className="bg-[#32b8a5] h-[52px] mx-[20px] mb-[40px] rounded-[40px] shadow-[0px_8px_12px_0px_rgba(50,184,165,0.2)] hover:bg-[#2da594] active:scale-98 transition-all duration-150 flex-shrink-0 relative"
      >
        <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
          <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[0.8px] whitespace-nowrap">
            {buttonText}
          </p>
        </div>
      </button>
    </motion.div>
  );
}