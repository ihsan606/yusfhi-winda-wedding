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
    "countdown",
    "akad",
    "resepsi",
    "ngunduh-mantu",
    "rsvp",
    "gift",
    "terima-kasih",
  ]) {
    expect(document.getElementById(id)).toBeInTheDocument();
  }
});

test("renders ceremony details with an inline map link per event, and the mempelai video scene", async () => {
  await renderPage();

  expect(screen.getByRole("heading", { name: "Akad Nikah", level: 2 })).toBeVisible();
  expect(screen.getAllByText("Ahad, 2 Agustus 2026")).toHaveLength(3);
  expect(screen.getAllByText("Ds. Kalipucung, RT 01/RW 04, Kec. Sanankulon, Kab. Blitar")).toHaveLength(2);

  const brideMapLinks = screen.getAllByRole("link", { name: "Buka peta Rumah Mempelai Wanita" });
  expect(brideMapLinks).toHaveLength(2);
  for (const link of brideMapLinks) expect(link).toHaveAttribute("target", "_blank");

  expect(screen.getByRole("link", { name: "Buka peta Rumah Mempelai Pria" })).toHaveAttribute("target", "_blank");
  expect(screen.getByTestId("mempelai-video")).toBeInTheDocument();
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
    countdown: "pendopo-mobile.webp",
    akad: "pendopo-mobile.webp",
    resepsi: "pendopo-mobile.webp",
    "ngunduh-mantu": "journey-mobile.webp",
    rsvp: "rsvp-mobile.webp",
    gift: "couple-garden-mobile.webp",
    "terima-kasih": "closing-mobile.webp",
  };

  for (const [id, filename] of Object.entries(expectedScenes)) {
    const artwork = screen.getByTestId(`scene-${id}`);
    expect(artwork).toHaveAttribute("src", `/images/generated/${filename}`);
  }

  expect(screen.getByTestId("scene-resepsi")).not.toHaveAttribute(
    "src",
    screen.getByTestId("scene-salam").getAttribute("src"),
  );
  expect(document.getElementById("rsvp")).not.toHaveClass("section-frame--dark");
  expect(document.getElementById("gift")).not.toHaveClass("section-frame--dark");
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
