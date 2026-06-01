import type { Meta, StoryObj } from '@storybook/react';
import Rectangle from '../index';

const meta = {
  title: 'Shapes/Rectangle',
  component: Rectangle,
  argTypes: {
    Fill: { control: 'color' },
  },
} satisfies Meta<typeof Rectangle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    Height: 100,
    Width: 100,
    Fill: '#0078d4',
  },
};
