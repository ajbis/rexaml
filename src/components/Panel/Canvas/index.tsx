import React, { FC, PropsWithChildren, CSSProperties } from 'react';
import styled from 'styled-components';
import { Consumer, Provider, createSizes } from '../../context/AutoSizeContext';
import useSizeId from '../../hooks/useSizeId';

type ElementProps = {
  Height?: string | number;
  Width?: string | number;
};

const StyledDiv = styled.div`
  box-sizing: border-box;
`;

type CanvasProps = PropsWithChildren<ElementProps>;

/**
 * Defines an area within which you can explicitly position child objects,
 * using coordinates that are relative to the Canvas area.
 */
const Canvas: FC<CanvasProps> = ({ Height = 'Auto', Width = 'Auto', children }) => {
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
        };
        
        return (
          <StyledDiv
            className="Canvas"
            style={style}
          >
            <Provider value={createSizes()}>
              {children}
            </Provider>
          </StyledDiv>
        );
      }}
    </Consumer>
  )
};

export default Canvas;
