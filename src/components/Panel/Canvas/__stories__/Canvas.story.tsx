import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Canvas from '../index';
import Rectangle from '../../../Shapes/Rectangle';

const meta = {
  title: 'Panel/Canvas',
  component: Canvas,
} satisfies Meta<typeof Canvas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Canvas Height={400} Width={600}>
      <Rectangle Height={100} Width={100} Fill="#0078d4" />
      <Rectangle Height={80} Width={120} Fill="#50e6ff" />
      <Rectangle Height={60} Width={80} Fill="#107c10" />
    </Canvas>
  ),
};
