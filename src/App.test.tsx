import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

describe("EduSphere LMS", () => {
  it("renders the public landing page", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: /make room for/i })).toBeInTheDocument();
  });

  it("filters the course catalogue by search term", () => {
    render(
      <MemoryRouter initialEntries={["/catalogue"]}>
        <App />
      </MemoryRouter>,
    );
    const search = screen.getByRole("searchbox", { name: /search courses/i });
    fireEvent.change(search, { target: { value: "React" } });
    expect(screen.getByText("React.js Complete Guide")).toBeInTheDocument();
    expect(screen.queryByText("Python for Data Science")).not.toBeInTheDocument();
  });
});