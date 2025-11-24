import { proxy } from 'valtio';
import { State } from './types';

const state = proxy<State>({
  intro: true,
  color: '#EFBD48',
  isLogoTexture: true,
  isFullTexture: false,
  logoDecal: 'https://raw.githubusercontent.com/adrianhajdin/project_threejs_ai/main/client/public/threejs.png',
  fullDecal: 'https://raw.githubusercontent.com/adrianhajdin/project_threejs_ai/main/client/public/threejs.png',
  logoP: 1, // 0: Left, 1: Center, 2: Right
  logoS: 1, // 0: Small, 1: Medium, 2: Large
  aiModel: 'gemini-2.5-flash-image',
  shirtStyle: 'classic',
});

export default state;