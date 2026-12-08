/**
 * Logotipo de Pay Mex (vectorizado del archivo original).
 * Usa currentColor: hereda el color del texto del contenedor.
 * Sin título se marca como decorativo (aria-hidden).
 */
const LOGO_PATH =
  'M3220 13129 c-382 -82 -666 -351 -768 -729 -26 -94 -26 -100 -30 -517 l-3 -422 -642 -3 -642 -4 -100 -27 c-388 -105 -685 -402 -793 -794 l-27 -98 0 -3855 c0 -4152 -3 -3894 52 -4065 104 -320 361 -583 678 -692 167 -57 150 -56 838 -60 l637 -4 0 -268 c0 -148 5 -314 10 -370 59 -575 542 -1008 1120 -1005 541 3 986 374 1095 914 13 64 16 282 22 1502 l6 1428 -965 0 c-870 0 -969 2 -1014 17 -74 24 -186 142 -242 253 l-42 86 0 2170 c0 2413 -6 2215 69 2369 51 104 135 190 234 239 144 71 -30 66 2352 66 l2150 0 58 -24 c143 -59 259 -156 306 -255 l26 -56 3 -942 2 -943 1100 0 1100 0 0 1673 c0 1400 -2 1687 -14 1767 -65 430 -364 789 -771 925 -150 51 -219 55 -882 55 l-612 0 -3 423 c-4 418 -4 423 -30 518 -96 355 -355 615 -711 716 -135 38 -528 46 -686 13 -387 -79 -677 -350 -779 -729 -25 -95 -26 -101 -30 -518 l-4 -423 -313 0 -314 0 -3 423 c-4 417 -4 423 -30 517 -96 355 -354 616 -708 716 -135 38 -548 46 -700 13z M5563 6292 c-100 -35 -171 -115 -193 -216 -8 -36 -10 -491 -8 -1566 l3 -1515 28 -57 c32 -64 80 -111 146 -142 l46 -21 1545 0 1545 0 57 28 c64 32 111 80 142 146 l21 46 0 1545 0 1545 -21 46 c-31 66 -78 114 -142 146 l-57 28 -1530 2 c-1448 2 -1533 2 -1582 -15z'

interface LogoProps {
  readonly className?: string
  readonly title?: string
}

export function Logo({ className, title = 'Pay Mex' }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1002 1336"
      xmlns="http://www.w3.org/2000/svg"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      <g transform="translate(0.000000,1336.000000) scale(0.100000,-0.100000)" fill="currentColor">
        <path d={LOGO_PATH} />
      </g>
    </svg>
  )
}
