import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Dagslistan } from "@/components/Dagslistan";
import { parseBookingsCsv } from "@/lib/dagslistan";

const FEL_FORMAT = "Datum,Tid,Regnummer\n2030-01-01,08:00,ABC123\n";

describe("CSV med fel format", () => {
  it("kastar ett tydligt fel när inget REG nr-fält finns", () => {
    expect(() => parseBookingsCsv(FEL_FORMAT)).toThrow("inget formulärfält med ”REG nr”");
  });

  it("kastar ett tydligt fel när REG nr saknar registreringsnummer", () => {
    expect(() => parseBookingsCsv("Formulär\nREG nr\n")).toThrow("Inga bokningar kunde tolkas");
  });

  it("visar felmeddelandet i gränssnittet", async () => {
    const { container } = render(<Dagslistan />);
    const input = container.querySelector('input[type="file"]')!;
    const bytes = new TextEncoder().encode(FEL_FORMAT);
    const file = new File([bytes], "fel.csv", { type: "text/csv" });
    // jsdom saknar File.arrayBuffer
    file.arrayBuffer = async () => bytes.buffer;

    fireEvent.change(input, { target: { files: [file] } });

    expect(await screen.findByText(/Fel format på CSV-filen/)).toBeInTheDocument();
  });
});
