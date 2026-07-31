import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { PortfolioConsole } from "@/components/portfolio-console";

describe("navigation links", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ repositories: [] }),
      }),
    );
  });

  it("renders sticky navigation anchors", () => {
    render(<PortfolioConsole />);
    expect(screen.getByRole("link", { name: "Hero" })).toHaveAttribute("href", "#hero");
    expect(screen.getByRole("link", { name: "Portfolio Agent" })).toHaveAttribute("href", "#agent");
    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "#projects");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  });
});
