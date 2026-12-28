// The plugins in Spectral Suite, with their demo videos on YouTube.
// Descriptions are from the old /spectralsuite/ page.

export interface Plugin {
  name: string;
  description: string;
  videos: string[]; // YouTube video ids
  shape: number[]; // bar heights (0-100) for the card's little spectrum
}

export const plugins: Plugin[] = [
  {
    name: 'Phase Lock',
    description: 'Locks the phase, the frequency, or both.',
    videos: ['qGX1eLIMen0'],
    shape: [40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40, 40],
  },
  {
    name: 'Morph',
    description: 'Reshapes the frequency content of the sound.',
    videos: ['SH5rzbxFa4M'],
    shape: [20, 35, 55, 75, 90, 100, 90, 75, 55, 35, 20, 30, 45, 30, 20, 12],
  },
  {
    name: 'Bin Scrambler',
    description: 'Scrambles frequency components over a range you set, at a rate you set.',
    videos: ['iY3gss8ljVA', 'jHky7Vbqz6U'],
    shape: [60, 15, 85, 30, 100, 10, 45, 70, 20, 90, 35, 55, 12, 80, 25, 50],
  },
  {
    name: 'Frequency Shift',
    description: 'Shifts frequencies up and down.',
    videos: ['RBVpPtHwRq4', 'qhzMPuzd_fY'],
    shape: [8, 8, 8, 8, 20, 45, 80, 100, 80, 45, 20, 8, 8, 8, 8, 8],
  },
  {
    name: 'Spectral Gate',
    description: 'Lets through only frequency components above, or below, a cut-off amplitude.',
    videos: ['1JYEtygN1RE', 'PxL0OAgxjAY'],
    shape: [70, 12, 90, 10, 8, 100, 14, 80, 9, 10, 75, 12, 95, 8, 60, 10],
  },
  {
    name: 'Frequency Magnet',
    description: 'Gradually pulls the frequency content towards one centre frequency.',
    videos: ['cWAH6HFsJLY', 'FI58xkY3LuE'],
    shape: [10, 15, 22, 32, 48, 70, 92, 100, 92, 70, 48, 32, 22, 15, 10, 8],
  },
  {
    name: 'Sinusoidal Shaped Filter',
    description: 'Filters the spectrum through a sine-shaped curve.',
    videos: ['MkF8ZIuajuA', '3nBAGk48Ji4'],
    shape: [50, 80, 100, 80, 50, 20, 8, 20, 50, 80, 100, 80, 50, 20, 8, 20],
  },
];

// A video review of the whole suite, by Naircol.
export const review = {
  video: '0OT8PVCDJIo',
  by: 'Naircol',
  byUrl: 'https://www.youtube.com/c/Naircol/videos',
};

export const sourceUrl = 'https://github.com/andrewreeman/SpectralSuite';
export const releasesUrl = 'https://github.com/andrewreeman/SpectralSuite/releases';
