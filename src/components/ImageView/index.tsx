import React from 'react';
import { useColorMode } from '@docusaurus/theme-common';
import { PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

interface ImageViewProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  darkSrc?: string;
}

export const ImageView: React.FC<ImageViewProps> = ({ src, darkSrc, children, ...rest }) => {
  const { colorMode } = useColorMode();
  const image = colorMode === 'dark' && darkSrc ? darkSrc : src;
  if (!image) return null;

  return (
    <PhotoView src={image}>
      <img
        src={image}
        {...rest}
        style={{ cursor: 'zoom-in', ...rest.style }}
      />
    </PhotoView>
  );
};
