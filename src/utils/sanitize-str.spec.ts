import { sanitizeStr } from "./sanitize-str";

describe("sanitizeStr (unit)", () => {
   test("Return a empty string when recived a falsy value", () => {
      // @ts-expect-error testing function without params
      expect(sanitizeStr()).toBe("");
   });

   test("Return a empty string when recived a value that is not string", () => {
      // @ts-expect-error testing function with incorrect param
      expect(sanitizeStr(123)).toBe("");
   });

   test("Confirm a trim in a string", () => {
      expect(sanitizeStr("   a   ")).toBe("a");
   });

   test("Confirm a normalizing NFC string", () => {
      const original = "e\u0301" // é
      const expected = "é"
      expect(expected).toBe(sanitizeStr(original));
   });
});
