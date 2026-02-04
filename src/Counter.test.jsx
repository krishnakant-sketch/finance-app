// Counter.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import { ContextProvider } from "./Context";
import Contextapi from "./Contextapi";

test.only("renders counter and increments value", () => {
  render(
    <ContextProvider>
      <Contextapi />
    </ContextProvider>
  );

  // Check initial value
  expect(screen.getByText(/Count:/)).toHaveTextContent("Count:0");

  // Click increment button
  fireEvent.click(screen.getByText("+"));

  // Verify updated value
  expect(screen.getByText(/Count:/)).toHaveTextContent("Count:1");
});
