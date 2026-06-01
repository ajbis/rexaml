import React, { FC, PropsWithChildren } from 'react';
import styled from 'styled-components';
import { createSizes, Provider } from '../../context/AutoSizeContext';

const Element = styled.div`
  height: 100%;
  width: 100%;
`;

type PageProps = PropsWithChildren<unknown>;

const Page: FC<PageProps> = ({ children }) => (
  <Provider value={createSizes()}>
    <Element className="Page">
      {children}
    </Element>
  </Provider>
);

export default Page;
