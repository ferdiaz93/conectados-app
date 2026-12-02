import Svg, { Circle, Ellipse, G, Path, Rect } from "react-native-svg";

import { CardColors } from "@/constants/theme";
import type { CardType } from "@/data/cards";

type CardIllustrationProps = Readonly<{
  type: CardType;
  size: number;
}>;

const W = CardColors.paper;
const K = CardColors.ink;

/**
 * Ilustraciones propias del dorso de cada tipo: figuras planas en blanco y
 * negro sobre el degradado, en el espíritu del mazo físico.
 * viewBox 200×220.
 */
export function CardIllustration({ type, size }: CardIllustrationProps) {
  return (
    <Svg width={size} height={size * 1.1} viewBox="0 0 200 220">
      {ILLUSTRATIONS[type]}
    </Svg>
  );
}

// Presentación: alguien que se presenta, con un globo de diálogo.
const presentacion = (
  <G>
    <Path d="M36 220 C36 168 64 146 100 146 C136 146 164 168 164 220 Z" fill={K} />
    <Rect x={88} y={118} width={24} height={34} rx={8} fill={W} />
    <Ellipse cx={100} cy={96} rx={30} ry={36} fill={W} />
    <Path
      d="M68 96 C62 60 84 50 102 50 C124 50 140 64 132 98 C128 82 118 74 104 74 C90 74 76 80 68 96 Z"
      fill={K}
    />
    <Circle cx={90} cy={100} r={3} fill={K} />
    <Circle cx={112} cy={100} r={3} fill={K} />
    <Path d="M92 114 Q101 122 110 114" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    <Rect x={124} y={16} width={64} height={42} rx={21} fill={W} />
    <Path d="M136 52 L128 72 L152 56 Z" fill={W} />
    <Circle cx={142} cy={37} r={4} fill={K} />
    <Circle cx={156} cy={37} r={4} fill={K} />
    <Circle cx={170} cy={37} r={4} fill={K} />
  </G>
);

// Descomprimir: figura relajada, ojos cerrados, con una taza humeante.
const descomprimir = (
  <G>
    <Path d="M30 220 C30 166 62 144 100 144 C138 144 170 166 170 220 Z" fill={W} />
    <Rect x={88} y={116} width={24} height={34} rx={8} fill={W} />
    <Ellipse cx={100} cy={92} rx={30} ry={35} fill={W} />
    <Path
      d="M70 86 C70 58 88 52 104 54 C122 56 134 66 130 88 C120 70 96 66 70 86 Z"
      fill={K}
    />
    <Path d="M84 96 Q90 101 96 96" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    <Path d="M106 96 Q112 101 118 96" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    <Path d="M92 112 Q101 119 110 112" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    <Path d="M62 170 C70 190 82 196 92 194" stroke={K} strokeWidth={2.5} strokeLinecap="round" fill="none" />
    <Path d="M138 170 C130 190 120 196 110 194" stroke={K} strokeWidth={2.5} strokeLinecap="round" fill="none" />
    <Rect x={84} y={176} width={34} height={36} rx={6} fill={K} />
    <Circle cx={124} cy={192} r={9} stroke={K} strokeWidth={5} fill="none" />
    <Path d="M92 168 Q86 160 92 152 Q98 144 92 136" stroke={W} strokeWidth={3} strokeLinecap="round" fill="none" />
    <Path d="M108 168 Q102 160 108 152 Q114 144 108 136" stroke={K} strokeWidth={3} strokeLinecap="round" fill="none" />
    <Circle cx={40} cy={50} r={4} fill={K} />
    <Circle cx={164} cy={40} r={3} fill={K} />
    <Circle cx={172} cy={96} r={5} fill={W} />
    <Circle cx={30} cy={110} r={3} fill={W} />
  </G>
);

// Perspectivas: alguien que mira lejos con un telescopio.
const perspectivas = (
  <G>
    <Path d="M120 200 L108 140 M120 200 L132 140" stroke={K} strokeWidth={4} strokeLinecap="round" />
    <G transform="rotate(-28 120 132)">
      <Rect x={70} y={120} width={94} height={24} rx={5} fill={K} />
      <Rect x={160} y={114} width={16} height={36} rx={4} fill={K} />
    </G>
    <Path d="M24 220 C24 172 40 148 64 148 C88 148 104 172 104 220 Z" fill={W} />
    <Circle cx={66} cy={118} r={26} fill={W} />
    <Path d="M44 108 C46 88 64 84 76 88 C86 92 92 100 90 110 C80 98 60 98 44 108 Z" fill={K} />
    <Circle cx={80} cy={120} r={3.5} fill={K} />
    <Path d="M90 156 L104 140" stroke={K} strokeWidth={2.5} strokeLinecap="round" />
    <Path d="M168 20 L171 30 L181 33 L171 36 L168 46 L165 36 L155 33 L165 30 Z" fill={W} />
    <Path d="M140 46 L142 52 L148 54 L142 56 L140 62 L138 56 L132 54 L138 52 Z" fill={W} />
    <Circle cx={186} cy={62} r={3} fill={W} />
    <Circle cx={120} cy={24} r={2.5} fill={W} />
  </G>
);

// Profundidad: una figura que baja por una escalera hacia adentro.
const profundidad = (
  <G>
    <Ellipse cx={100} cy={184} rx={78} ry={26} fill={K} />
    <Path d="M80 30 L80 184 M120 30 L120 184" stroke={W} strokeWidth={6} strokeLinecap="round" />
    {[48, 74, 100, 126, 152, 178].map((y) => (
      <Path key={y} d={`M80 ${y} L120 ${y}`} stroke={W} strokeWidth={5} strokeLinecap="round" />
    ))}
    <Circle cx={100} cy={70} r={14} fill={K} />
    <Circle cx={95} cy={68} r={2.5} fill={W} />
    <Rect x={88} y={84} width={24} height={42} rx={11} fill={K} />
    <Path d="M90 94 L80 78 M110 94 L120 104" stroke={K} strokeWidth={6} strokeLinecap="round" />
    <Path d="M94 124 L88 150 M106 124 L112 140" stroke={K} strokeWidth={6} strokeLinecap="round" />
    <Ellipse cx={100} cy={184} rx={40} ry={10} fill="#000000" opacity={0.35} />
  </G>
);

const ILLUSTRATIONS: Record<CardType, React.ReactElement> = {
  presentacion,
  descomprimir,
  perspectivas,
  profundidad,
};
