import LahoreScene from "@/components/landmarks/LahoreScene";
import KarachiScene from "@/components/landmarks/KarachiScene";
import IslamabadScene from "@/components/landmarks/IslamabadScene";
import HunzaScene from "@/components/landmarks/HunzaScene";
import PeshawarScene from "@/components/landmarks/PeshawarScene";
import QuettaScene from "@/components/landmarks/QuettaScene";

const SCENES = {
  lahore: LahoreScene,
  karachi: KarachiScene,
  islamabad: IslamabadScene,
  hunza: HunzaScene,
  peshawar: PeshawarScene,
  quetta: QuettaScene,
};

export default function LandmarkArt({ id }) {
  const Scene = SCENES[id] || LahoreScene;
  return <Scene />;
}
