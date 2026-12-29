import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { getRandomTeamName } from '../data/gameData';
import svgPaths from '../../imports/StartScreen/svg-rkeejco008';
import { motion, useMotionValue, useTransform } from 'motion/react';

function StartScreen() {
  const navigate = useNavigate();
  const { gameState, addTeam, setPointsToWin, removeTeam, renameTeam } = useGame();
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [swipedTeamId, setSwipedTeamId] = useState<string | null>(null);

  // Add first team by default if none exist (only on mount)
  useEffect(() => {
    if (gameState.teams.length === 0) {
      const firstTeam = getRandomTeamName([]);
      addTeam(firstTeam);
    }
  }, []);

  const handleAddTeam = () => {
    const usedNames = gameState.teams.map(t => t.name);
    const newName = getRandomTeamName(usedNames);
    addTeam(newName);
  };

  const handleStartEdit = (team: any) => {
    setSwipedTeamId(null);
    setEditingTeamId(team.id);
    setEditingName(team.name);
  };

  const handleSaveEdit = () => {
    if (editingTeamId && editingName.trim()) {
      renameTeam(editingTeamId, editingName.trim());
    }
    setEditingTeamId(null);
    setEditingName('');
  };

  const handleCancelEdit = () => {
    setEditingTeamId(null);
    setEditingName('');
  };

  const handleStart = () => {
    if (gameState.teams.length < 2) {
      alert('Моля добавете поне 2 отбора');
      return;
    }
    navigate('/select');
  };

  const handleCloseSwipe = () => {
    setSwipedTeamId(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="backdrop-blur-[2px] bg-white overflow-clip relative rounded-[34px] h-screen w-screen max-w-[393px] mx-auto flex flex-col"
    >
      {/* Green background at top */}
      <div className="absolute bg-[#32b8a5] h-[547px] left-0 top-0 w-full" />

      {/* Title on green background */}
      <p className="font-extrabold leading-[normal] text-[24px] text-white tracking-[0.72px] text-center pt-[80px] mb-[28px] relative z-10">НОВА ИГРА</p>

      {/* White rounded content container */}
      <div className="flex-1 bg-white rounded-t-[40px] px-[20px] pt-[18px] relative z-10 overflow-y-auto" onClick={handleCloseSwipe}>
        <p className="font-medium leading-[20px] text-[#a6a6a6] text-[12px] text-center tracking-[0.36px] mb-[20px]">
          ПЕЧЕЛИ ОТБОРЪТ КОЙТО ПЪРВИ ДОСТИГНЕ:
        </p>

        {/* Points selection */}
        <div className="flex gap-[12px] items-center mb-[20px]" onClick={(e) => e.stopPropagation()}>
          {[5, 10, 15].map(points => (
            <button
              key={points}
              onClick={() => setPointsToWin(points)}
              className={`flex-[1_0_0] h-[52px] rounded-[40px] transition-all duration-150 active:scale-95 origin-center ${
                gameState.pointsToWin === points
                  ? 'bg-[#32b8a5] shadow-[0px_8px_12px_0px_rgba(50,184,165,0.2)]'
                  : 'bg-white border border-[#f2f2f2]'
              }`}
            >
              <p className={`font-bold leading-[normal] text-[20px] ${
                gameState.pointsToWin === points ? 'text-white' : 'text-black'
              }`}>
                {points}
              </p>
            </button>
          ))}
        </div>

        <div className="h-[1px] bg-[#f2f2f2] mb-[20px]" />

        {/* Teams list */}
        <div className="space-y-[16px]">
          {gameState.teams.map((team, index) => (
            <div
              key={team.id}
              className="relative h-[66px] overflow-hidden rounded-[16px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Action buttons behind */}
              <div className="absolute right-0 top-0 h-full flex gap-[8px] items-center">
                <button
                  onClick={() => {
                    setSwipedTeamId(null);
                    handleStartEdit(team);
                  }}
                  className="bg-white border border-[#f2f2f2] size-[66px] rounded-[16px] flex items-center justify-center hover:opacity-70 active:scale-90 transition-all duration-150"
                >
                  <svg className="size-[24px]" fill="none" viewBox="0 0 24 24" stroke="#32B8A5" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setSwipedTeamId(null);
                    removeTeam(team.id);
                  }}
                  className="bg-white border border-[#f2f2f2] size-[66px] rounded-[16px] flex items-center justify-center hover:opacity-70 active:scale-90 transition-all duration-150"
                >
                  <svg className="size-[24px]" fill="none" viewBox="0 0 24 24" stroke="#32B8A5" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              {/* Team card (draggable) */}
              <motion.div
                drag={editingTeamId === team.id ? false : "x"}
                dragConstraints={{ left: -148, right: 0 }}
                dragElastic={0.1}
                onDragStart={() => {
                  // Close any other swiped team when starting to drag
                  if (swipedTeamId && swipedTeamId !== team.id) {
                    setSwipedTeamId(null);
                  }
                }}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -50) {
                    setSwipedTeamId(team.id);
                  } else {
                    setSwipedTeamId(null);
                  }
                }}
                onTap={() => {
                  // Close swipe when tapping on the card
                  if (swipedTeamId === team.id) {
                    setSwipedTeamId(null);
                  }
                }}
                animate={{
                  x: swipedTeamId === team.id ? -148 : 0
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-white border border-[#f2f2f2] border-solid h-[66px] rounded-[16px] relative cursor-grab active:cursor-grabbing"
              >
                {editingTeamId === team.id ? (
                  // Edit mode
                  <div className="flex items-center justify-center h-full px-[12px] gap-[8px]" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveEdit();
                        if (e.key === 'Escape') handleCancelEdit();
                      }}
                      className="flex-1 font-bold text-[16px] text-black text-center bg-transparent outline-none border-b-2 border-[#32b8a5]"
                      autoFocus
                    />
                    <button
                      onClick={handleSaveEdit}
                      className="size-[24px] flex items-center justify-center hover:opacity-70 active:scale-90 transition-all duration-150"
                    >
                      <svg className="size-full" fill="none" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="#32B8A5" />
                      </svg>
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="size-[24px] flex items-center justify-center hover:opacity-70 active:scale-90 transition-all duration-150"
                    >
                      <svg className="size-full" fill="none" viewBox="0 0 24 24">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="#B2B2B2" />
                      </svg>
                    </button>
                  </div>
                ) : (
                  // Display mode
                  <div className="-translate-x-1/2 -translate-y-1/2 absolute left-1/2 top-1/2 w-full px-4">
                    <p className="font-medium leading-[16px] text-[#b2b2b2] text-[12px] text-center">ОТБОР</p>
                    <p className="font-bold leading-[normal] text-[16px] text-black text-center mt-1 whitespace-nowrap overflow-hidden text-ellipsis">{team.name}</p>
                  </div>
                )}
              </motion.div>
            </div>
          ))}

          {/* Add Team Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddTeam();
            }}
            className="bg-[#f2f2f2] h-[52px] rounded-[40px] w-full hover:bg-[#e8e8e8] active:scale-98 transition-all duration-150"
          >
            <div className="flex items-center justify-center gap-[10px]">
              <div className="size-[24px]">
                <svg className="size-full" fill="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p2a6e0600} fill="#32B8A5" />
                </svg>
              </div>
              <p className="font-bold leading-[normal] text-[#32b8a5] text-[16px] tracking-[0.48px]">ДОБАВИ ОТБОР</p>
            </div>
          </button>
        </div>
      </div>

      {/* Start Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleStart();
        }}
        className="bg-[#32b8a5] h-[52px] mx-[20px] mb-[40px] rounded-[40px] shadow-[0px_8px_12px_0px_rgba(50,184,165,0.2)] hover:bg-[#2da594] active:scale-98 transition-all duration-150 flex-shrink-0 relative z-10"
      >
        <div className="-translate-x-1/2 absolute content-stretch flex h-[22px] items-center justify-center left-1/2 pb-[10px] top-[20px] w-[175px]">
          <p className="font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[0.8px] whitespace-nowrap">НАЧАЛО</p>
        </div>
      </button>
    </motion.div>
  );
}

export default StartScreen;