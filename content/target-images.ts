import type { StaticImageData } from "next/image";
import alienTarget from "@/assets/images/targets/alien-target.webp";
import b27Target from "@/assets/images/targets/b27-target.webp";
import b8Target from "@/assets/images/targets/b8-target.webp";
import battleshipTarget from "@/assets/images/targets/battleship-target.webp";
import boarTarget from "@/assets/images/targets/boar-target.webp";
import bottlesTarget from "@/assets/images/targets/bottles-target.webp";
import bullseyeTarget from "@/assets/images/targets/bullseye-target.webp";
import cansTarget from "@/assets/images/targets/cans-target.webp";
import cardsTarget from "@/assets/images/targets/cards-target.webp";
import claysTarget from "@/assets/images/targets/clays-target.webp";
import dotTortureTarget from "@/assets/images/targets/dot-torture-target.webp";
import ducksTarget from "@/assets/images/targets/ducks-target.webp";
import fbiQTarget from "@/assets/images/targets/fbi-q-target.webp";
import fiveBullseyeTarget from "@/assets/images/targets/five-bullseye-target.webp";
import fruitTarget from "@/assets/images/targets/fruit-target.webp";
import ornamentsTarget from "@/assets/images/targets/ornaments-target.webp";
import pinsTarget from "@/assets/images/targets/pins-target.webp";
import platesTarget from "@/assets/images/targets/plates-target.webp";
import pumpkinsTarget from "@/assets/images/targets/pumpkins-target.webp";
import redDotZeroTarget from "@/assets/images/targets/red-dot-zero-target.webp";
import rifle25YardZeroTarget from "@/assets/images/targets/rifle-25-yard-zero-target.webp";
import rifleSightInTarget from "@/assets/images/targets/rifle-sight-in-target.webp";
import silhouetteTarget from "@/assets/images/targets/silhouette-target.webp";
import ticTacToeTarget from "@/assets/images/targets/tic-tac-toe-target.webp";
import trexTarget from "@/assets/images/targets/trex-target.webp";
import zombieTarget from "@/assets/images/targets/zombie-target.webp";

/** The gallery picture for each target, by slug (content/targets.ts). */
export const targetImages: Record<string, StaticImageData> = {
  "alien-target": alienTarget,
  "b27-target": b27Target,
  "b8-target": b8Target,
  "battleship-target": battleshipTarget,
  "boar-target": boarTarget,
  "bottles-target": bottlesTarget,
  "bullseye-target": bullseyeTarget,
  "cans-target": cansTarget,
  "cards-target": cardsTarget,
  "clays-target": claysTarget,
  "dot-torture-target": dotTortureTarget,
  "ducks-target": ducksTarget,
  "fbi-q-target": fbiQTarget,
  "five-bullseye-target": fiveBullseyeTarget,
  "fruit-target": fruitTarget,
  "ornaments-target": ornamentsTarget,
  "pins-target": pinsTarget,
  "plates-target": platesTarget,
  "pumpkins-target": pumpkinsTarget,
  "red-dot-zero-target": redDotZeroTarget,
  "rifle-25-yard-zero-target": rifle25YardZeroTarget,
  "rifle-sight-in-target": rifleSightInTarget,
  "silhouette-target": silhouetteTarget,
  "tic-tac-toe-target": ticTacToeTarget,
  "trex-target": trexTarget,
  "zombie-target": zombieTarget,
};
