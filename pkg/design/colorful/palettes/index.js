import { twNeutral } from './oklch/tw-neutral.js';
import { twAmber } from './oklch/tw-amber.js';
import { twBlue } from './oklch/tw-blue.js';
import { twCyan } from './oklch/tw-cyan.js';
import { twEmerald } from './oklch/tw-emerald.js';
import { twFuchsia } from './oklch/tw-fuchsia.js';
import { twGray } from './oklch/tw-gray.js';
import { twGreen } from './oklch/tw-green.js';
import { twIndigo } from './oklch/tw-indigo.js';
import { twLime } from './oklch/tw-lime.js';
import { twOrange } from './oklch/tw-orange.js';
import { twPink } from './oklch/tw-pink.js';
import { twPurple } from './oklch/tw-purple.js';
import { twRed } from './oklch/tw-red.js';
import { twRose } from './oklch/tw-rose.js';
import { twSky } from './oklch/tw-sky.js';
import { twSlate } from './oklch/tw-slate.js';
import { twStone } from './oklch/tw-stone.js';
import { twTeal } from './oklch/tw-teal.js';
import { twViolet } from './oklch/tw-violet.js';
import { twYellow } from './oklch/tw-yellow.js';
import { twZinc } from './oklch/tw-zinc.js';
import { twOlive } from './oklch/tw-olive.js';
import { twMist } from './oklch/tw-mist.js';
import { twTaupe } from './oklch/tw-taupe.js';
import { twMauve } from './oklch/tw-mauve.js';
import { caribe } from './oklch/caribe.js';
import { conifer } from './oklch/conifer.js';
import { indico } from './oklch/indico.js';
import { malva } from './oklch/malva.js';
import { basic } from './oklch/basic.js';

import { caribe as caribeHex } from './hex/caribe.js';
import { conifer as coniferHex } from './hex/conifer.js';
import { indico as indicoHex } from './hex/indico.js';
import { malva as malvaHex } from './hex/malva.js';
import { basic as basicHex } from './hex/basic.js';

export const palettes = {
  oklch: {
    neutral: twNeutral,
    amber: twAmber,
    blue: twBlue,
    cyan: twCyan,
    emerald: twEmerald,
    fuchsia: twFuchsia,
    gray: twGray,
    green: twGreen,
    indigo: twIndigo,
    lime: twLime,
    orange: twOrange,
    pink: twPink,
    purple: twPurple,
    red: twRed,
    rose: twRose,
    sky: twSky,
    slate: twSlate,
    stone: twStone,
    teal: twTeal,
    violet: twViolet,
    yellow: twYellow,
    zinc: twZinc,
    olive: twOlive,
    mist: twMist,
    taupe: twTaupe,
    mauve: twMauve,
    caribe,
    conifer,
    indico,
    malva,
    basic
  },
  hex: {
    caribe: caribeHex,
    conifer: coniferHex,
    indico: indicoHex,
    malva: malvaHex,
    basic: basicHex
  }
};
