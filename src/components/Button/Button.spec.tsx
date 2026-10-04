// ⚠️ Esse é um teste de implementação consciente:
// Estamos testando se o botão tem as classes certas baseadas em props.
// A Testing Library recomenda evitar esse tipo de teste,
// mas nesse caso, o comportamento *é* visual.
// Logo, esse teste é necessário e justificado.

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from ".";

const VARIANT_DEFAULT_CLASSES = "bg-blue-600 hover:bg-blue-700 text-blue-100";
const VARIANT_DANGER_CLASSES = "bg-red-600 hover:bg-red-700 text-red-100";
const VARIANT_GHOST_CLASSES = "bg-slate-300 hover:bg-slate-400 text-slate-950";

const SIZE_MD_CLASSES =
   "text-base/tight py-2 px-4 rounded-md [&_svg]:w-4 [&_svg]:h-4 gap-2";
const SIZE_SM_CLASSES =
   "text-xs/tight py-1 px-2 rounded-sm [&_svg]:w-3 [&_svg]:h-3 gap-1";
const SIZE_LG_CLASSES =
   "text-lg/tight py-4 px-6 rounded-lg [&_svg]:w-5 [&_svg]:h-5 gap-3";
const DISABLED_CLASSES =
   "disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed";

describe("<Button />", () => {
   describe("Default props and JSX", () => {
      test("should render button with default props (just with children)", async () => {
         render(<Button>Enviar formulario</Button>);

         // resultRender.debug();

         const button = screen.getByRole("button", {
            name: /enviar formulario/i,
         });

         expect(button).toBeInTheDocument();
         expect(button).toHaveClass(VARIANT_DEFAULT_CLASSES);
         expect(button).toHaveClass(SIZE_MD_CLASSES);

         // expect(button).toMatchSnapshot();
      });

      test("Verify if default props of JSX works", async () => {
         const handleClick = vi.fn();
         render(
            <Button onClick={handleClick} type="submit" aria-hidden="false">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = screen.getByText("Enviar formulario");

         await userEvent.click(button);

         expect(handleClick).toHaveBeenCalledTimes(1);
         expect(button).toHaveAttribute("type", "submit");
         expect(button).toHaveAttribute("aria-hidden", "false");
      });
   });

   describe("Variants (variant)", () => {
      test("Check if default apply a correct color", async () => {
         render(
            <Button variant="default" title="o botão default">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = screen.getByTitle(/o botão default/i);

         expect(button).toHaveClass(VARIANT_DEFAULT_CLASSES);
      });

      test("Check if danger apply a correct color", async () => {
         render(
            <Button variant="danger" title="o botão danger">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = screen.getByTitle(/o botão danger/i);

         expect(button).toHaveClass(VARIANT_DANGER_CLASSES);
      });

      test("Check if ghost apply a correct color", async () => {
         render(
            <Button variant="ghost" title="o botão ghost">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = screen.getByTitle(/o botão ghost/i);

         expect(button).toHaveClass(VARIANT_GHOST_CLASSES);
      });
   });

   describe("Sizes (size)", () => {
      test("Size sm should been small", async () => {
         render(
            <Button size="sm" data-testid="botao-sm">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = screen.getByTestId(/botao-sm/i);

         expect(button).toHaveClass(SIZE_SM_CLASSES);
      });

      test("Size md should been medium", async () => {
         render(
            <Button size="md" data-testid="botao-md">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = screen.getByTestId(/botao-md/i);

         expect(button).toHaveClass(SIZE_MD_CLASSES);
      });

      test("Size lg should been large", async () => {
         const { container } = render(
            <Button size="lg" id="botao-lg">
               Enviar formulario
            </Button>,
         );

         // resultRender.debug();

         const button = container.querySelector("#botao-lg");

         expect(button).toHaveClass(SIZE_LG_CLASSES);
      });
   });

   describe("disabled", () => {
      test("Classes for disabled states are correct", async () => {
         render(<Button disabled>Loading...</Button>);

         // resultRender.debug();

         const button = screen.getByRole("button", {
            name: /Loading.../i,
         });

         expect(button).toHaveClass(DISABLED_CLASSES);
      });
   });
});
