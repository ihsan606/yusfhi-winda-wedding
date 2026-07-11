import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import HomePage from "@/app/page";

afterEach(cleanup);

async function renderPage() {
  const page = await HomePage({ searchParams: Promise.resolve({}) });
  render(page);
}

test("renders the full invitation journey with every requested section", async () => {
  await renderPage();

  for (const id of [
    "opening",
    "salam",
    "quote",
    "mempelai",
    "resepsi",
    "map",
    "ngunduh-mantu",
    "rsvp",
    "gift",
    "terima-kasih",
  ]) {
    expect(document.getElementById(id)).toBeInTheDocument();
  }
});

test("renders ceremony details, map actions, and the couple illustration accessibly", async () => {
  await renderPage();

  expect(screen.getByRole("heading", { name: "Akad Nikah" })).toBeVisible();
  expect(screen.getAllByText("Ahad, 2 Agustus 2026")).toHaveLength(2);
  expect(screen.getAllByText("Ds. Kalipucung, RT 01/RW 04, Kec. Sanankulon, Kab. Blitar")).toHaveLength(3);
  expect(screen.getByRole("link", { name: "Buka peta Rumah Mempelai Wanita" })).toHaveAttribute("target", "_blank");
  expect(screen.getByAltText("Ilustrasi chibi Yushfi dan Winda dalam busana pengantin Jawa Timur")).toBeVisible();
});

test("marks Arabic verses with the correct language direction", async () => {
  await renderPage();

  const arabic = screen.getByText(/وَمِنْ اٰيٰتِهٖٓ/);

  expect(arabic).toHaveAttribute("lang", "ar");
  expect(arabic).toHaveAttribute("dir", "rtl");
});

test("uses distinct responsive artwork across the cinematic storyline", async () => {
  await renderPage();

  const expectedScenes = {
    salam: "salam-mobile.webp",
    quote: "salam-mobile.webp",
    mempelai: "couple-garden-mobile.webp",
    resepsi: "pendopo-mobile.webp",
    map: "journey-mobile.webp",
    "ngunduh-mantu": "journey-mobile.webp",
    rsvp: "evening-mobile.webp",
    gift: "evening-mobile.webp",
    "terima-kasih": "closing-mobile.webp",
  };

  for (const [id, filename] of Object.entries(expectedScenes)) {
    const artwork = screen.getByTestId(`scene-${id}`);
    expect(artwork).toHaveAttribute("src", `/images/generated/${filename}`);
  }

  expect(screen.getByTestId("scene-resepsi")).not.toHaveAttribute(
    "src",
    screen.getByTestId("scene-mempelai").getAttribute("src"),
  );
  expect(document.getElementById("rsvp")).toHaveClass("section-frame--dark");
  expect(document.getElementById("terima-kasih")).toHaveClass("section-frame--dark");
});

test("renders generated raster motion layers as decorative images", async () => {
  await renderPage();

  const cloudLayers = screen.getAllByTestId("motion-clouds");
  const foregroundLayers = screen.getAllByTestId("motion-foreground");

  expect(cloudLayers.length).toBeGreaterThan(0);
  expect(foregroundLayers.length).toBeGreaterThan(0);
  for (const image of [...cloudLayers, ...foregroundLayers]) {
    expect(image).toHaveAttribute("alt", "");
  }
});
