import { api } from "encore.dev/api";
import { isEven, EvenResponse, EvenResponse2 } from "@repo/is-even";

export const isEvenApi = api<{ number: number }, EvenResponse>(
  { expose: true, method: "POST", path: "/is-even" },
  async ({ number }: { number: number }) => {
    return {
      isEven: isEven(number),
      message: `Is the number ${number} even? ${isEven(number)}`,
    };
  }
);

export const isEvenApi2 = api<{ number: number }, EvenResponse2>(
  { expose: true, method: "POST", path: "/is-even2" },
  async ({ number }: { number: number }) => {
    return {
      isEven: isEven(number),
      message: `Is the number ${number} even? ${isEven(number)}`,
    };
  }
);
