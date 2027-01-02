import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  deviceScaleFactor: 0.68,
  reducedMotion: "reduce",
});
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.setDefaultTimeout(10000);
const loc = (s) => page.locator(s);
const click = (n) =>
  page.getByRole("button", { name: n, exact: true }).first().click();
const close = () => page.keyboard.press("Escape");
const root = process.env.PREVIEW || "http://localhost:5173/";
for (const width of [375, 1440, 768]) {
  await page.setViewportSize({ width, height: 1000 });
  for (const site of ["rawtalks", "vamshi", "rawnanimous", "swio"]) {
    console.log(width, site);
    await page.goto(root + site);
    await loc("main").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(670);
    if (process.env.CAPTURE)
      await page.screenshot({ path: "research/" + site + width + ".jpg" });
    assert.equal(await page.evaluate(() => document.body.scrollWidth), width);
    if (process.env.LAYOUT) continue;
    if (site === "rawtalks") {
      const size = async (n) => assert.equal(await loc(".openEp").count(), n);
      await size(6);
      assert.equal(
        await loc(".openEp h3").first().innerText(),
        "Hanu Raghavapudi",
      );
      assert.equal(await loc(".openEp h3").nth(1).innerText(), "Pattabhi Vemulapati");
      assert.equal(await loc(".latest img").getAttribute("src"), "/GiOCJp5idZY.jpg");
      await loc(".latest").click();
      await loc(".videoFrame").waitFor();
      assert.equal(await loc("dialog .listenIcons a").count(), 3);
      assert.equal(
        await loc("dialog").evaluate(
          (x) => x.scrollHeight <= x.clientHeight + 1,
        ),
        true,
      );
      await close();
      await click("Next");
      await size(6);
      await click("Previous");
      await loc(".save").first().click();
      await page.reload();
      await loc(".libraryTools select").selectOption("Saved");
      await size(1);
      await loc(".save").first().click();
      await loc(".libraryTools select").selectOption("Latest");
      await click("Show All");
      await size(26);
      for (const button of await loc(".openEp").all()) {
        await button.click();
        assert.equal(await loc(".chapter").count(), 0);
        await close();
      }
      await click("Show Less");
      await size(6);
      await loc(".formatList button").last().click();
      assert.match(await loc(".formatArt").getAttribute("href"), /9p8N2YPQikA/);
      assert.equal(await loc(".brandWall img").count(), 10);
      assert.equal(await loc(".brandWall img[alt=Scaler]").count(), 1);
      assert.equal(await loc(".policyLinks a").count(), 3);
      assert.equal(await loc(".platformScene:not([inert])").count(), 3);
      await loc(".brandWall").scrollIntoViewIfNeeded();
      await page.waitForFunction(() =>
        Array.from(
          document.querySelectorAll(".brandWall img,.reviewRoll img"),
        ).every((img) => img.naturalWidth > 0),
      );
      await loc("input[type=search]").fill("sleep");
      await size(1);
      await click("Sports");
      await size(0);
      await click("Clear filters");
      await size(6);
      await click("Guest Nomination");
    } else if (site === "vamshi") {
      assert.doesNotMatch(
        await loc("main").innerText(),
        /HK Media|Journalist Fact File|Copy bio|Behind the mic|Food services|Bhookr|↗/i,
      );
      for (const selector of [
        ".vkSocial button",
        ".vkYears button",
        ".vkList button",
      ]) {
        for (const item of await loc(selector).all()) {
          await item.click();
          assert.equal(await item.getAttribute("aria-pressed"), "true");
        }
      }
      await click("Previous");
      await page.waitForFunction(
        () =>
          Math.abs(
            document
              .querySelector(".vkFilm article:nth-child(4)")
              .getBoundingClientRect().x -
              document.querySelector(".vkWindow").getBoundingClientRect().x,
          ) < 2,
      );
      assert.match(await loc(".vkDetail h3").innerText(), /Raw Fund/);
    } else if (site === "rawnanimous") {
      assert.equal(await loc(".rmCredits a").count(), 11);
      await click("Next moment");
      assert.match(await loc(".rmMoment").getAttribute("href"), /t=350s/);
      await loc(".rmFilters button").nth(2).click();
      await page.waitForFunction(
        () => document.querySelectorAll(".rmCredits a").length === 4,
      );
      await loc(".rmPitch .btn").click();
      await loc(".rmTile").nth(1).click();
      await loc(".rmGallery").waitFor();
      await click("Still 02");
      assert.match(await loc("dialog h2").textContent(), /Raw Experience/);
      await close();
      assert.doesNotMatch(
        await loc("main").innerText(),
        /Campaign snapshot|Suggested deliverables|72[.]97M|63[.]08M|9[.]89M|115[+]|4[.]6M|12[+]/i,
      );
      await click("Get in touch");
      assert.equal(await loc("dialog select").count(), 0);
    } else {
      for (const i of [0, 1, 2]) {
        await loc(".router button").nth(i).click();
        assert.equal(await loc("#Services article").count(), [2, 3, 2][i]);
      }
      await click("All services");
      assert.equal(await loc("#Services article").count(), 5);
      assert.equal(await loc(".wall").first().locator("img").count(), 9);
      assert.equal(await loc("#WhySwio article").count(), 5);
      assert.equal(await loc("#Process article").count(), 4);
      await loc(".swDiscuss").first().click();
    }
    await loc("input[name=Name]").fill("Demo");
    await loc("input[name=Email]").fill("test@example.com");
    await loc("textarea").fill("Test");
    await loc("form button").click();
    if (site === "swio") {
      await loc('[role=status] a[href^="https://wa.me/"]').waitFor();
      await loc('[role=status] a[href^="mailto:swiocorporate@gmail.com"]').waitFor();
    } else {
      await loc("[role=status] a").waitFor();
    }
  }
}
await page.goto(root);
await loc('.folio a[href="mailto:nishwithache@gmail.com"]').waitFor();
await loc('.folio a[href="tel:+919014350017"]').waitFor();
for (const path of ["vamshi", "rawnanimous", "swio", "rawtalks"]) {
  await page.locator('.folio nav a[href="/' + path + '"]').click();
  await page.waitForURL("**/" + path);
  await page.goBack();
}
assert.deepEqual(errors, []);
await browser.close();
