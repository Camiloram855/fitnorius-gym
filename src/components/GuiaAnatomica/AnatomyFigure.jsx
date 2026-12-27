import maleFront from './figures/male-front.webp';
import maleBack from './figures/male-back.webp';
import femaleFront from './figures/female-front.webp';
import femaleBack from './figures/female-back.webp';
import { muscleRegions } from './anatomyRegions';
import './AnatomyFigure.css';

const illustrations = {
  male: { front: maleFront, back: maleBack },
  female: { front: femaleFront, back: femaleBack },
};

export default function AnatomyFigure({ gender = 'male', view = 'front', getMuscleProps }) {
  const muscles = muscleRegions[gender][view];

  return (
    <svg
      viewBox="-200 -8 400 616"
      className="w-full h-auto max-h-[560px]"
      role="group"
      aria-label={`Modelo anatómico ${gender === 'male' ? 'masculino' : 'femenino'} - vista ${view === 'front' ? 'frontal' : 'posterior'}`}
    >
      <image
        href={illustrations[gender][view]}
        x="-200"
        y="0"
        width="400"
        height="600"
        pointerEvents="none"
        aria-hidden="true"
      />
      {Object.entries(muscles).map(([name, path]) => (
        <g key={name} className="anatomy-region" {...getMuscleProps(name)}>
          <path d={path} />
          <path d={path} transform="scale(-1 1)" />
        </g>
      ))}
    </svg>
  );
}
