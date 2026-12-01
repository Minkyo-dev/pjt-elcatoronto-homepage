import {DM_Sans, Noto_Sans_KR} from 'next/font/google';

// Variable font with the optical-size axis (auto optical sizing, see globals.css).
const dmSans = DM_Sans({subsets: ['latin'], axes: ['opsz'], variable: '--font-dm-sans', display: 'swap'});
// Korean glyphs are split into many unicode-range files; do not preload them all.
const notoKr = Noto_Sans_KR({subsets: ['latin'], variable: '--font-noto-kr', display: 'swap', preload: false});

export const fontVariables = `${dmSans.variable} ${notoKr.variable}`;
