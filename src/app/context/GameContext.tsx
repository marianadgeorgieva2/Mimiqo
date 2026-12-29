import { createContext, useContext, useState, ReactNode } from 'react';

export interface Team {
  id: string;
  name: string;
  score: number;
}

export interface GameState {
  teams: Team[];
  pointsToWin: number;
  currentTeamIndex: number;
  selectedMode: 'mimics' | 'drawing' | null;
  currentWord: string;
  usedWords: string[];
}

interface GameContextType {
  gameState: GameState;
  addTeam: (name: string) => void;
  removeTeam: (id: string) => void;
  renameTeam: (id: string, newName: string) => void;
  setPointsToWin: (points: number) => void;
  setSelectedMode: (mode: 'mimics' | 'drawing') => void;
  setCurrentWord: (word: string) => void;
  nextTurn: () => void;
  updateScore: (teamId: string, delta: number) => void;
  resetGame: () => void;
  startNewRound: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

const initialState: GameState = {
  teams: [],
  pointsToWin: 10,
  currentTeamIndex: 0,
  selectedMode: null,
  currentWord: '',
  usedWords: []
};

export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialState);

  const addTeam = (name: string) => {
    setGameState(prev => ({
      ...prev,
      teams: [...prev.teams, { id: crypto.randomUUID(), name, score: 0 }]
    }));
  };

  const removeTeam = (id: string) => {
    setGameState(prev => ({
      ...prev,
      teams: prev.teams.filter(team => team.id !== id)
    }));
  };

  const renameTeam = (id: string, newName: string) => {
    setGameState(prev => ({
      ...prev,
      teams: prev.teams.map(team =>
        team.id === id ? { ...team, name: newName } : team
      )
    }));
  };

  const setPointsToWin = (points: number) => {
    setGameState(prev => ({ ...prev, pointsToWin: points }));
  };

  const setSelectedMode = (mode: 'mimics' | 'drawing') => {
    setGameState(prev => ({ ...prev, selectedMode: mode }));
  };

  const setCurrentWord = (word: string) => {
    setGameState(prev => ({ 
      ...prev, 
      currentWord: word,
      usedWords: [...prev.usedWords, word]
    }));
  };

  const nextTurn = () => {
    setGameState(prev => ({
      ...prev,
      currentTeamIndex: (prev.currentTeamIndex + 1) % prev.teams.length,
      selectedMode: null,
      currentWord: ''
    }));
  };

  const updateScore = (teamId: string, delta: number) => {
    setGameState(prev => ({
      ...prev,
      teams: prev.teams.map(team =>
        team.id === teamId ? { ...team, score: Math.max(0, team.score + delta) } : team
      )
    }));
  };

  const resetGame = () => {
    setGameState(initialState);
  };

  const startNewRound = () => {
    setGameState(prev => ({
      ...prev,
      selectedMode: null,
      currentWord: ''
    }));
  };

  return (
    <GameContext.Provider value={{
      gameState,
      addTeam,
      removeTeam,
      renameTeam,
      setPointsToWin,
      setSelectedMode,
      setCurrentWord,
      nextTurn,
      updateScore,
      resetGame,
      startNewRound
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within GameProvider');
  }
  return context;
}