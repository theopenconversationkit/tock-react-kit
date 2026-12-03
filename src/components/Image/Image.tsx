import styled, { StyledComponent } from '@emotion/styled';
import { forwardRef, DetailedHTMLProps, HTMLAttributes } from 'react';
import { prop } from 'styled-tools';
import '../../styles/theme';
import { css, Interpolation, Theme } from '@emotion/react';
import { useImageRenderer } from '../../settings/RendererSettings';
import { Button as ButtonData } from '../../model/buttons';
import UrlButton from '../buttons/UrlButton';
import PostBackButton from '../buttons/PostBackButton';

const ImageOuter: StyledComponent<
  DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>
> = styled.div`
  max-width: ${prop('theme.sizing.conversation.width')};
  width: 100%;
`;

export const ImageContainer: StyledComponent<
  DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>
> = styled.div`
  padding: 0.5em;
  background: ${prop('theme.palette.background.card')};
  color: ${prop('theme.palette.text.card')};
  border-radius: ${prop('theme.sizing.borderRadius')};
  border: 2px solid ${prop('theme.palette.text.card')};
  width: 20em;

  ${prop('theme.overrides.card.cardContainer', '')};
`;

const normalImageCss: Interpolation<Theme> = [
  css`
    max-width: 100%;
    max-height: 100%;
  `,
  (theme) => theme.overrides?.card?.cardImage,
];

const ButtonList: StyledComponent<
  DetailedHTMLProps<HTMLAttributes<HTMLUListElement>, HTMLUListElement>
> = styled.ul`
  margin: 0.5em 0 0;
  list-style: none;
  padding: 0;

  ${prop('theme.overrides.buttons.buttonList', '')};
  ${prop('theme.overrides.card.buttonList', '')};

  & > li {
    padding: 0;
    margin: 0 0.5em;
    display: inline-block;

    ${prop('theme.overrides.buttons.buttonContainer', '')};
    ${prop('theme.overrides.card.buttonContainer', '')};
  }
`;

const imageButtonBaseStyle = (theme: Theme) => css`
  border: 2px solid ${theme.palette.text.card};
  border-radius: ${theme.sizing.borderRadius};

  color: ${theme.palette.text.card};

  &:hover,
  &:focus,
  &:active {
    color: ${theme.palette.background.card};
    background: ${theme.palette.text.card};
  }

  margin: 0.25em 0;
`;

const urlButtonStyle: Interpolation<Theme> = [
  imageButtonBaseStyle,
  (theme) => theme.overrides?.buttons?.urlButton,
  (theme) => theme.overrides?.card?.cardButton,
];

const postBackButtonStyle: Interpolation<Theme> = [
  imageButtonBaseStyle,
  (theme) => theme.overrides?.buttons?.postbackButton,
  (theme) => theme.overrides?.card?.cardButton,
];

export interface ImageProps {
  title?: string;
  url?: string;
  alternative?: string;
  buttons?: ButtonData[];
  onAction?: (button: ButtonData) => void;
}

const Image = forwardRef<HTMLDivElement, ImageProps>(function imageRender(
  { title, url: src, alternative: alt, buttons, onAction }: ImageProps,
  ref,
) {
  const ImageRenderer = useImageRenderer('standalone');
  const renderButton = (button: ButtonData, index: number) => (
    <li key={index}>
      {'url' in button ? (
        <UrlButton buttonData={button} customStyle={urlButtonStyle} />
      ) : (
        <PostBackButton
          buttonData={button}
          customStyle={postBackButtonStyle}
          onClick={() => onAction?.(button)}
        />
      )}
    </li>
  );
  return (
    <ImageOuter ref={ref}>
      <ImageContainer>
        {src && (
          <a target="_blank" href={src} rel="noreferrer">
            <ImageRenderer src={src} alt={alt} css={normalImageCss} />
          </a>
        )}
        {Array.isArray(buttons) && buttons.length > 0 && (
          <ButtonList role="group" aria-label={title ?? alt}>
            {buttons.map(renderButton)}
          </ButtonList>
        )}
      </ImageContainer>
    </ImageOuter>
  );
});

export default Image;
