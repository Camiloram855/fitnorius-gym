import { useId } from 'react';
import hands from './hands.png';
import plate from './anatomy.png';
import { figures } from './anatomyRegions';
import './AnatomyFigure.css';

export default function AnatomyFigure({ gender = 'male', view = 'front', getMuscleProps }) {
  const id = useId();
  const { center, wrist, wristY, muscles } = figures[gender][view];
  const front = view === 'front';
  const male = gender === 'male';
  const scale = male ? 1.68 : 1.47;
  // The rear plate shows the outer edge of the hand, with the thumb hidden.
  const rearHand = male
    ? 'scale(-.89 .65) translate(-840 -235.5)'
    : 'scale(-.91 .74) translate(-1719 -254)';
  return (
    <svg
      viewBox="-250 80 500 690"
      className="w-full h-auto max-h-[560px]"
      role="group"
      aria-label={`Modelo anatómico ${gender === 'male' ? 'masculino' : 'femenino'} - vista ${view === 'front' ? 'frontal' : 'posterior'}`}
    >
      <defs>
        <image id={`${id}-body`} href={plate} width="1774" height="887" />
        {front && <image id={`${id}-hands`} href={hands} width="387" height="66" />}
        <linearGradient id={`${id}-blend`}>
          <stop offset="84%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>
        <mask id={`${id}-wrist`} maskUnits="userSpaceOnUse" x="-41" y="-20" width="50" height="40">
          <rect x="-41" y="-20" width="50" height="40" fill={`url(#${id}-blend)`} />
        </mask>
        {/* Convert the plate's dark backdrop to transparency, preserving fine highlights. */}
        <filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feColorMatrix values="
            .36 .72 .12 0 .025
            .36 .72 .12 0 .025
            .36 .72 .12 0 .035
            1.2 2.4 .4 0 -.34" />
        </filter>
      </defs>
      <g pointerEvents="none" aria-hidden="true" filter={`url(#${id})`} opacity=".87">
        <svg x={-wrist} y="80" width={2 * wrist} height="690"
          viewBox={`${center - wrist} 80 ${2 * wrist} 690`} overflow="hidden">
          <use href={`#${id}-body`} />
        </svg>
        {/* Align each hand at the wrist and fade the reference into the forearm. */}
        {[-1, 1].map(side => (
          <g key={side} transform={`translate(${side * wrist} ${wristY}) scale(${-side * scale} ${scale})`}>
            <g mask={`url(#${id}-wrist)`}>
              {front ? (
                <use href={`#${id}-hands`} transform={side === -1
                  ? 'translate(-41 -29.5)'
                  : 'scale(-1 1) translate(-330 -30)'} />
              ) : (
                <use href={`#${id}-body`} transform={rearHand} />
              )}
            </g>
          </g>
        ))}
      </g>
      {Object.entries(muscles).map(([name, path]) => (
        <g key={name} className="anatomy-region" {...getMuscleProps(name)}>
          <path d={path} />
          <path d={path} transform="scale(-1 1)" />
        </g>
      ))}
    </svg>
  );
}
