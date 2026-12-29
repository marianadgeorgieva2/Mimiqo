import { createBrowserRouter } from "react-router";
import SplashScreen from "./screens/SplashScreen";
import IntroScreen1 from "./screens/IntroScreen1";
import IntroScreen2 from "./screens/IntroScreen2";
import StartScreen from "./screens/StartScreen";
import SelectScreen from "./screens/SelectScreen";
import WordScreen from "./screens/WordScreen";
import TimerScreen from "./screens/TimerScreen";
import TimeoutScreen from "./screens/TimeoutScreen";
import ScoringScreen from "./screens/ScoringScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/intro1",
    Component: IntroScreen1,
  },
  {
    path: "/intro2",
    Component: IntroScreen2,
  },
  {
    path: "/start",
    Component: StartScreen,
  },
  {
    path: "/select",
    Component: SelectScreen,
  },
  {
    path: "/word",
    Component: WordScreen,
  },
  {
    path: "/timer",
    Component: TimerScreen,
  },
  {
    path: "/timeout",
    Component: TimeoutScreen,
  },
  {
    path: "/scoring",
    Component: ScoringScreen,
  },
]);
