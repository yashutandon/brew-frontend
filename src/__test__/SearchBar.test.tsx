import { render, screen, fireEvent } from "@testing-library/react";
import { SearchBar } from "@/components/SearchBar";

// Framer Motion mock so Jest doesn't choke on animations
jest.mock("framer-motion", () => ({
  motion: {
    form: ({ children, ...p }: React.PropsWithChildren<object>) => (
      <form {...p}>{children}</form>
    ),
    button: ({ children, ...p }: React.PropsWithChildren<object>) => (
      <button {...p}>{children}</button>
    ),
    span: ({ children, ...p }: React.PropsWithChildren<object>) => (
      <span {...p}>{children}</span>
    ),
  },
  AnimatePresence: ({ children }: React.PropsWithChildren<object>) => (
    <>{children}</>
  ),
}));

describe("SearchBar", () => {
  it("renders the input field", () => {
    render(<SearchBar onSearch={jest.fn()} isLoading={false} />);
    expect(screen.getByPlaceholderText(/Enter IMDb ID/i)).toBeInTheDocument();
  });

  it("calls onSearch with input value on submit", () => {
    const onSearch = jest.fn();
    render(<SearchBar onSearch={onSearch} isLoading={false} />);
    const input = screen.getByPlaceholderText(/Enter IMDb ID/i);
    fireEvent.change(input, { target: { value: "tt0133093" } });
    fireEvent.submit(input.closest("form")!);
    expect(onSearch).toHaveBeenCalledWith("tt0133093");
  });

  it("shows loading state when isLoading=true", () => {
    render(<SearchBar onSearch={jest.fn()} isLoading={true} />);
    expect(screen.getByText(/Analyzing/i)).toBeInTheDocument();
  });
});