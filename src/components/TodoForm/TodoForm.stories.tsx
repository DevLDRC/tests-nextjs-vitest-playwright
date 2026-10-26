import type { Meta, StoryObj } from "@storybook/react";
import { todoActionStoryMock } from "@/core/__tests__/mocks/todo-action-story";
import { TodoForm } from ".";

// import { fn } from "@storybook/test";

const meta: Meta<typeof TodoForm> = {
   title: "Components/Forms/TodoForm",
   component: TodoForm,
   decorators: [
      (Story) => (
         <div>
            <Story />
         </div>
      ),
   ],
   argTypes: {
      action: {
         control: false,
      },
   },
};

export default meta;

type Story = StoryObj<typeof TodoForm>;

export const Default: Story = {
   args: {
      action: todoActionStoryMock.create.success,
   },
};

export const WithError: Story = {
   args: {
      action: todoActionStoryMock.create.error,
   },
};
