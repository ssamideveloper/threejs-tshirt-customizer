import React from 'react';

export enum EditorTab {
  COLOR = 'color',
  FILE = 'file',
  AI = 'ai',
  POSITION = 'position',
  SIZE = 'size',
  STYLE = 'style',
}

export enum FilterTab {
  LOGO = 'logoShirt',
  STYLISH = 'stylishShirt',
}

export interface State {
  intro: boolean;
  color: string;
  isLogoTexture: boolean;
  isFullTexture: boolean;
  logoDecal: string;
  fullDecal: string;
  logoP: number;
  logoS: number;
  aiModel: string;
  shirtStyle: 'classic' | 'sharp' | 'relaxed';
}

export interface TabProps {
  name: string;
  icon: React.ReactNode;
  isActive?: boolean;
  onClick: () => void;
  isFilterTab?: boolean;
  isOnFilter?: boolean;
}

export interface Irgb {
  r: number;
  g: number;
  b: number;
}