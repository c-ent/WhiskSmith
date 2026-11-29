import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import Home from "./page";

describe("Whisksmith homepage", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it("renders the intro experience as React and shows 2D fallback when WebGL is unavailable", async () => {
    const { container } = render(<Home />);
    expect(screen.getByRole("heading", { name: /craft your drink persona/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Whisk Your Vibe" })).toBeInTheDocument();
    expect(screen.queryByTitle("Whiskmith drink persona")).not.toBeInTheDocument();
    await waitFor(() => {
      expect(container.querySelector(".fallback-drink")).toBeInTheDocument();
    });
  });

  it("supports keyboard-driven quiz progression and back navigation", async () => {
    render(<Home />);
    fireEvent.click(screen.getByRole("button", { name: "Whisk Your Vibe" }));

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
    expect(screen.getByRole("heading", { name: /your perfect morning starts with/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "1" });
    await new Promise((resolve) => setTimeout(resolve, 620));

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "2");
    expect(screen.getByText("Ceremonial Matcha")).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "1");
  });
});
