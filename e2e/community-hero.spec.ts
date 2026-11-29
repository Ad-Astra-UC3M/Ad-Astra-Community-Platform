/** Comprueba que el corte del hero no deja una junta visible al cambiar de anchura. */
import { expect, test } from "@playwright/test";
import sharp from "sharp";

test("el fondo del hero continúa sin junta hasta la diagonal", async ({ page }, testInfo) => {
  const widths = testInfo.project.name === "desktop" ? [836, 1280] : [390];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const photo = page.getByRole("img", { name: "Estudiantes conversan con integrantes de Ad Astra en el campus" });
    await expect.poll(() => photo.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    if (width < 768) continue;

    const box = await photo.boundingBox();
    expect(box).not.toBeNull();
    // Cruza la antigua junta vertical, lejos del texto y de la diagonal amarilla.
    const strip = await page.screenshot({ clip: {
      x: Math.floor(box!.x) - 4, y: Math.ceil(box!.y + box!.height * 0.25),
      width: 8, height: Math.floor(box!.height * 0.4),
    } });
    const { data, info } = await sharp(strip).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const background = [...data.subarray(0, info.channels)];
    for (let offset = 0; offset < data.length; offset += info.channels) {
      expect([...data.subarray(offset, offset + info.channels)], `junta a ${width}px, píxel ${offset / info.channels}`).toEqual(background);
    }
  }
});

test("el recorrido interactivo de la portada cambia de pestaña, simula el pase QR y respeta el ancho móvil", async ({ page }, testInfo) => {
  await page.goto("/");

  const tablist = page.getByRole("tablist", { name: "Módulos de Comunidad Ad Astra" });
  await expect(tablist).toBeVisible();

  const workshopsTab = tablist.getByRole("tab", { name: /Talleres y turnos/ });
  const qrTab = tablist.getByRole("tab", { name: /Tarjeta QR digital/ });
  const opportunitiesTab = tablist.getByRole("tab", { name: /Prácticas e I\+D/ });
  const profileTab = tablist.getByRole("tab", { name: /Perfil y talento/ });

  await expect(workshopsTab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Integración CubeSat");

  await qrTab.click();
  await expect(qrTab).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Simular lectura en puerta" }).click();
  await expect(page.getByRole("status")).toContainText("Asistencia validada");

  await opportunitiesTab.click();
  await expect(opportunitiesTab).toHaveAttribute("aria-selected", "true");
  const panel = page.getByRole("tabpanel");
  await expect(panel).toContainText("Entidad colaboradora del sector aeroespacial");
  await panel.getByRole("button", { name: "Guardar", exact: true }).first().click();
  await expect(panel.getByRole("button", { name: "Guardada", exact: true })).toHaveCount(2);

  await profileTab.click();
  await expect(profileTab).toHaveAttribute("aria-selected", "true");
  const consentSwitch = panel.getByRole("switch", { name: "Autorización de difusión para empresas" });
  await expect(consentSwitch).toHaveAttribute("aria-checked", "true");
  await consentSwitch.click();
  await expect(consentSwitch).toHaveAttribute("aria-checked", "false");

  await workshopsTab.click();
  await expect(workshopsTab).toHaveAttribute("aria-selected", "true");

  if (testInfo.project.name !== "desktop") {
    await page.setViewportSize({ width: 320, height: 740 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
    await page.setViewportSize({ width: 390, height: 844 });
  }

  await page.getByRole("heading", { name: /Tu paso por la UC3M en órbita/i }).scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: /Personaliza tu rostro en la comunidad/i })).toBeVisible();
  await page.waitForTimeout(550);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: testInfo.outputPath(`landing-${testInfo.project.name}-full.png`), fullPage: true });
  await qrTab.click();
  await expect(page.getByRole("heading", { name: "Una sola tarjeta para todas tus actividades" })).toBeVisible();
  await page.waitForTimeout(350);
  await page.screenshot({ path: testInfo.outputPath(`landing-${testInfo.project.name}-qr-tab.png`) });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
