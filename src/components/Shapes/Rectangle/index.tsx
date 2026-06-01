import React, { FC, PropsWithChildren, CSSProperties } from 'react';
import styled from 'styled-components';
import { Consumer } from '../../context/AutoSizeContext';
import useSizeId from '../../hooks/useSizeId';

type ElementProps = {
  Height?: string | number;
  Width?: string | number;
  Fill?: string;
};

const Element = styled.div`
  box-sizing: border-box;
`;

type RectangleProps = PropsWithChildren<ElementProps>;

/**
 * Draws a rectangle shape.
 */
const Rectangle: FC<RectangleProps> = ({ Height = 'Auto', Width = 'Auto', Fill, children }) => {
  const sizeId = useSizeId();

  return (
    <Consumer>
      {({
          getHeightOf,
          getWidthOf,
          setHeightOf,
          setWidthOf,
        }) => {
        setHeightOf(sizeId, Height);
        setWidthOf(sizeId, Width);

        const height = getHeightOf(sizeId)?.cssValue || 'auto';
        const width = getWidthOf(sizeId)?.cssValue || 'auto';
        const style: CSSProperties = {
          height: height as string | number,
          width: width as string | number,
          backgroundColor: Fill || '#000',
        };
        
        return (
          <Element
            className="Rectangle"
            style={style}
          >
            {children}
          </StyledDiv>
        );
      }}
    </Consumer>
  )
};

export default Rectangle;
