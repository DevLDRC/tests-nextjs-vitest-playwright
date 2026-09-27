import type { Preview } from "@storybook/react";

// @ts-expect-error: Unknown import error
import "../src/app/globals.css";
// @ts-expect-error: Unknown import error
import "./storybook.css";

const preview: Preview = {
   parameters: {
      backgrounds: {
         values: [
            // { name: 'dark', value: '#000000' },
            { name: "light", value: "ffffff" },
         ],
         default: "light",
      },
      controls: {
         matchers: {
            color: /(background|color)$/i,
            date: /Date$/i,
         },
      },
   },
   decorators: [
      (Story) => (
         <div className="w-full h-full flex justify-center items-center">
            <Story />
         </div>
      ),
   ],
};

export default preview;
