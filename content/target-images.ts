import type { StaticImageData } from "next/image";
import aliensTarget from "@/assets/images/targets/aliens-target.webp";
import b27Target from "@/assets/images/targets/b27-target.webp";
import b8Target from "@/assets/images/targets/b8-target.webp";
import balloonsTarget from "@/assets/images/targets/balloons-target.webp";
import battleshipTarget from "@/assets/images/targets/battleship-target.webp";
import bullseyeTarget from "@/assets/images/targets/bullseye-target.webp";
import cansTarget from "@/assets/images/targets/cans-target.webp";
import dotTortureTarget from "@/assets/images/targets/dot-torture-target.webp";
import ducksTarget from "@/assets/images/targets/ducks-target.webp";
import fbiQTarget from "@/assets/images/targets/fbi-q-target.webp";
import fiveBullseyeTarget from "@/assets/images/targets/five-bullseye-target.webp";
import fruitTarget from "@/assets/images/targets/fruit-target.webp";
import ornamentsTarget from "@/assets/images/targets/ornaments-target.webp";
import pinsTarget from "@/assets/images/targets/pins-target.webp";
import pumpkinsTarget from "@/assets/images/targets/pumpkins-target.webp";
import redDotZeroTarget from "@/assets/images/targets/red-dot-zero-target.webp";
import rifle25YardZeroTarget from "@/assets/images/targets/rifle-25-yard-zero-target.webp";
import rifleSightInTarget from "@/assets/images/targets/rifle-sight-in-target.webp";
import robotTarget from "@/assets/images/targets/robot-target.webp";
import silhouetteTarget from "@/assets/images/targets/silhouette-target.webp";
import ticTacToeTarget from "@/assets/images/targets/tic-tac-toe-target.webp";
import trexTarget from "@/assets/images/targets/trex-target.webp";
import zombieTarget from "@/assets/images/targets/zombie-target.webp";

/** The gallery picture for each target, by slug (content/targets.ts). */
export const targetImages: Record<string, StaticImageData> = {
  "aliens-target": aliensTarget,
  "b27-target": b27Target,
  "b8-target": b8Target,
  "balloons-target": balloonsTarget,
  "battleship-target": battleshipTarget,
  "bullseye-target": bullseyeTarget,
  "cans-target": cansTarget,
  "dot-torture-target": dotTortureTarget,
  "ducks-target": ducksTarget,
  "fbi-q-target": fbiQTarget,
  "five-bullseye-target": fiveBullseyeTarget,
  "fruit-target": fruitTarget,
  "ornaments-target": ornamentsTarget,
  "pins-target": pinsTarget,
  "pumpkins-target": pumpkinsTarget,
  "red-dot-zero-target": redDotZeroTarget,
  "rifle-25-yard-zero-target": rifle25YardZeroTarget,
  "rifle-sight-in-target": rifleSightInTarget,
  "robot-target": robotTarget,
  "silhouette-target": silhouetteTarget,
  "tic-tac-toe-target": ticTacToeTarget,
  "trex-target": trexTarget,
  "zombie-target": zombieTarget,
};
