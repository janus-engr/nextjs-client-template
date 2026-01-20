import { render, screen } from "@testing-library/react";
import { Button } from "@/components/ui/button";

describe("Button", () => {
  it("renders the label", () => {
    render(<Button>Press me</Button>);
    expect(screen.getByText("Press me")).toBeInTheDocument();
  });
});
