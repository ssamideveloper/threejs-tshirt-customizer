import gsap from 'gsap';
import { MutableRefObject } from 'react';

export const canvasDownloader = () => {
  const canvas = document.querySelector('canvas');
  if (canvas) {
    const dataURL = canvas.toDataURL();
    const link = document.createElement('a');
    link.href = dataURL;
    link.download = 'Tshirt.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

export const reader = (file: File): Promise<string> =>
  new Promise((resolve) => {
    const fileReader = new FileReader();
    fileReader.onload = () => resolve(fileReader.result as string);
    fileReader.readAsDataURL(file);
  });

export const getContrastingColor = (color: string) => {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
  return (yiq >= 128) ? 'black' : 'white';
};

const timeline = gsap.timeline();

export const doGsap = (tref: MutableRefObject<null>) => {
  timeline.from(tref.current, { y: '-100%', duration: 4, ease: 'bounce' }, 0);
};