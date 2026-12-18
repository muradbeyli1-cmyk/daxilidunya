import type { ComponentType } from "react";
import type { GameProps } from "@/lib/types";
import Colors from "./Colors";
import Inkblots from "./Inkblots";
import Drawing from "./Drawing";
import TimeRooms from "./TimeRooms";
import Forest from "./Forest";
import Closeness from "./Closeness";
import Emotions from "./Emotions";
import Logic from "./Logic";
import Memory from "./Memory";
import GoNoGo from "./GoNoGo";
import Bart from "./Bart";
import Delay from "./Delay";
import Trust from "./Trust";
import Moral from "./Moral";
import Quick from "./Quick";

export const GAME_COMPONENTS: Record<string, ComponentType<GameProps>> = {
  colors: Colors, inkblots: Inkblots, drawing: Drawing, timerooms: TimeRooms, forest: Forest,
  closeness: Closeness, emotions: Emotions, logic: Logic, memory: Memory, gonogo: GoNoGo,
  bart: Bart, delay: Delay, trust: Trust, moral: Moral, quick: Quick,
};
