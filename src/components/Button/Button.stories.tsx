import type { Meta, StoryObj } from "@storybook/react";
import { Button } from ".";

const meta = {
   component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
   args: {
      children: "Hi everyone!",
      variant: "default",
      size: "md"
   },
};

export const Ghost: Story = {
   args: {
      children: "Hi everyone!",
      variant: "ghost",
      size: "md"

   },
};

export const Danger: Story = {
   args: {
      children: "Hi everyone!",
      variant: "danger",
      size: "md"

   },
};