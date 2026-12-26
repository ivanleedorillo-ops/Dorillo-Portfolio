"""Optional Chromium regression checks against a local static preview."""
import os
from urllib.parse import unquote
from playwright.sync_api import sync_playwright

BASE = os.getenv("PORTFOLIO_URL", "http://127.0.0.1:8184/").rstrip("/") + "/"
WIDTHS = [320, 360, 375, 390, 393, 430, 768, 1024, 1280, 1440, 1920]


def layout(page, home):
    assert page.get_attribute(".brand", "href") == ("#top" if home else "index.html")
    assert page.get_by_role("link", name="Ivan Lee Dorillo — Home").count() == 1
    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 850})
        for theme in ["light", "dark"]:
            page.evaluate("theme => document.documentElement.dataset.theme = theme", theme)
            assert page.evaluate("""() => {
                const box = selector => document.querySelector(selector).getBoundingClientRect()
                const header = box('header')
                const images = [...document.querySelectorAll('.brand img,footer strong img')]
                    .filter(img => img.offsetWidth)
                const size = innerWidth <= 650 ? 33 : 38
                return images.length === 2 && images.every((img,i) =>
                    img.classList.contains('mark-' + document.documentElement.dataset.theme) &&
                    img.naturalWidth && img.width === img.height && img.width === (i ? 24 : size)) &&
                    Math.abs(images[0].getBoundingClientRect().top + size/2 - header.top - header.height/2) < 1 &&
                    box('.brand').right < box('#theme-toggle').left &&
                    header.height === (innerWidth <= 650 ? 66 : innerWidth <= 960 ? 71 : 83)
            }"""), (width, theme)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
            assert page.evaluate("""[...document.querySelectorAll('h1,h2,h3,button,label,summary,li')]
                .filter(el=>el.offsetWidth && el.scrollWidth>el.offsetWidth+1)
                .map(el=>el.outerHTML.slice(0,90))""") == [], width
            if home:
                assert page.evaluate("""[...document.querySelectorAll('.timeline-connector')].every(el=>{
                    const start=el.previousElementSibling.getBoundingClientRect()
                    const end=el.parentNode.nextElementSibling.firstElementChild.getBoundingClientRect()
                    const line=el.getBoundingClientRect()
                    return line.height>line.width ?
                        line.top>start.bottom && line.bottom<end.top :
                        line.left>start.right && line.right<end.left
                })"""), width
                assert page.evaluate("""Math.round(document.querySelector('h1').offsetHeight /
                    parseFloat(getComputedStyle(document.querySelector('h1')).lineHeight)) === 3"""), width
                for selector in [".logic", "#events-0", "#events-1"]:
                    if selector == ".logic":
                        page.locator("[data-ws-stage=build]").evaluate("e=>e.click()")
                    else:
                        page.locator("[data-ws-stage=solution]").evaluate("e=>e.click()")
                        page.locator(f'[aria-controls="{selector[1:]}"]').evaluate("e=>e.click()")
                    assert page.locator(selector).evaluate("""el=>el.offsetWidth>0 &&
                        el.getBoundingClientRect().bottom <= document.querySelector('.insight').getBoundingClientRect().top &&
                        el.scrollWidth<=el.clientWidth+1"""), (width, selector)
                assert page.evaluate("""[...document.querySelectorAll('input,select,textarea')].every(
                    el=>el.getBoundingClientRect().right<=innerWidth)"""),width
    page.evaluate("document.documentElement.dataset.theme='light'")


def keyboard(page):
    page.set_viewport_size({"width": 390, "height": 844})
    page.click("#nav-toggle")
    page.keyboard.press("Tab")
    assert page.locator("nav a:first-child").evaluate("e=>e===document.activeElement")
    page.keyboard.press("Escape")
    assert not page.is_visible("nav")
    page.click("#nav-toggle")
    page.click("nav a[href='#projects']")
    assert page.url.endswith("#projects") and not page.is_visible("nav")
    page.click("#theme-toggle")
    page.reload()
    assert page.locator("html").get_attribute("data-theme") == "dark"
    assert "dark.webp" in page.get_attribute("#panel-office img", "src")
    page.click("#theme-toggle")
    page.click(".hero a[href='#contact']")
    assert page.url.endswith("#contact")
    page.click(".hero a[href='#projects']")
    assert page.url.endswith("#projects")
    page.click("[data-ws-stage=problem]")
    assert "Start with a question" in page.inner_text(".insight")
    page.keyboard.press("ArrowRight")
    assert page.locator("#hero-workspace").get_attribute("data-stage") == "build"
    assert page.is_visible(".logic") and not page.is_visible(".schedule")
    page.keyboard.press("End")
    page.locator(".days button").last.press("Enter")
    assert page.is_visible("#events-1") and not page.is_visible("#events-0")
    page.locator(".days button").first.press("Space")
    assert page.is_visible("#events-0") and not page.is_visible("#events-1")
    assert page.evaluate("document.getAnimations().length===0")
    page.click("#tab-office")
    page.keyboard.press("ArrowRight")
    assert page.is_visible("#panel-analytics")
    page.keyboard.press("End")
    assert page.is_visible("#panel-report")
    page.keyboard.press("Home")
    assert page.is_visible("#panel-office")


def projects(page):
    for key in ["researchvault", "horizondownload", "horizonbias"]:
        page.click("[data-filter=learning]")
        page.click(f".service a[href='#project-{key}']")
        page.wait_for_selector("#project-"+key)
        assert page.get_attribute("[data-filter=all]", "aria-pressed")=="true"
    page.goto(BASE+"#project-researchvault")
    page.reload()
    assert page.is_visible("#project-researchvault")
    page.click("#about summary")
    assert page.is_visible("#about dd")
    for key, count in {"featured":3, "business":2, "web":5, "data":2, "learning":2, "all":7}.items():
        page.locator("[data-filter="+key+"]").press("Enter")
        assert page.locator(".projects article:visible").count() == count
    for button in page.locator("article button[aria-haspopup=dialog]").all():
        button.focus()
        button.press("Enter")
        assert page.is_visible("#project-modal")
        page.click("#project-modal .preview")
        assert page.is_visible("#preview-modal")
        page.keyboard.press("Escape")
        assert page.is_visible("#project-modal") and not page.is_visible("#preview-modal")
        page.keyboard.press("Escape")
        assert button.evaluate("el=>el===document.activeElement")


def inquiry(page):
    intercepted = []

    def mock(route):
        intercepted.append(route.request.post_data_json)
        route.fulfill(json={"success": "true" if len(intercepted) > 1 else "false"})

    page.route("https://formsubmit.co/**", mock)
    page.click("#contact-submit")
    assert page.locator("[aria-invalid=true]").count() == 4 and not intercepted
    page.fill("#contact-name", "QA Example")
    page.fill("#contact-email", "qa@example.org")
    page.fill("[name=organization]", "Example & Co")
    page.select_option("#contact-inquiryType", "Existing system improvement")
    page.fill("#contact-message", "We enter the same data twice.")
    page.click("form summary")
    page.fill("[name=details]", "A spreadsheet")
    page.evaluate("()=>{const f=document.querySelector('form');f.requestSubmit();f.requestSubmit()}")
    href = page.locator("#contact-status a").get_attribute("href")
    assert len(intercepted)==1 and "Example & Co" in unquote(href) and "spreadsheet" in href
    assert page.input_value("#contact-message")
    page.click("#contact-submit")
    page.wait_for_function("document.querySelector('#contact-status').textContent.includes('accepted')")
    assert len(intercepted)==2 and not page.input_value("#contact-message")
    # A company is optional, even on a successful request.
    for option in page.locator("#contact-inquiryType option").all()[1:]:
        category = option.inner_text()
        page.fill("#contact-name", "QA Example")
        page.fill("#contact-email", "qa@example.org")
        page.select_option("#contact-inquiryType", category)
        page.fill("#contact-message", "An example inquiry for testing.")
        page.click("#contact-submit")
        page.wait_for_function("document.querySelector('#contact-status').textContent.includes('accepted')")
        assert intercepted[-1]["inquiryType"] == category and not intercepted[-1]["organization"]
    assert len(intercepted)==11


def navigation(page):
    for width in [390, 1440]:
        page.set_viewport_size({"width":width, "height":850})
        for a in page.locator("nav a[href^='#']").all():
            if width==390:
                page.click("#nav-toggle")
            if not a.is_visible():
                continue
            dest=a.get_attribute("href")
            a.click()
            assert page.url.endswith(dest) and page.is_visible(dest)
        if width==390 and page.is_visible("nav"):
            page.keyboard.press("Escape")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_BIN"))
    p = browser.new_page(reduced_motion="reduce")
    p.set_default_timeout(4500)
    errors = []
    p.on("pageerror", lambda exc: errors.append(str(exc)))
    p.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
    for path in ["", "bizmind.html"]:
        p.goto(BASE+path)
        p.evaluate("document.fonts.ready")
        if not path:
            p.click("#about summary")
            p.click("form summary")
        layout(p, not path)
        navigation(p)
        print("Layout passed", path or "home", WIDTHS, "both themes")
        if not path:
            keyboard(p)
            projects(p)
            inquiry(p)
        else:
            for width in [320, 1440]:
                p.set_viewport_size({"width":width,"height":850})
                for tab in p.locator("#screens button").all():
                    tab.click()
                    p.click("#screens .preview:visible")
                    p.locator("#preview-modal img").evaluate("el=>el.decode()")
                    p.locator("#zoom").press("Enter")
                    assert p.is_visible("#image-frame.zoomed")
                    p.keyboard.press("Escape")
                for tab in p.locator("#examples button").all():
                    tab.click()
                    assert p.locator(".example:visible").count()==1
                    assert p.evaluate("document.body.scrollWidth <= innerWidth")
    p.emulate_media(reduced_motion="no-preference")
    p.goto(BASE)
    p.click("nav a[href='#process']")
    p.wait_for_selector(".timeline-step.seen")
    assert not errors, errors
    for path in ["", "bizmind.html"]:
        static = browser.new_page(java_script_enabled=False, viewport={"width":320,"height":800})
        static.goto(BASE+path)
        assert static.locator("nav a:visible").count()>=5
        assert static.locator(".preview:visible").count()==(7 if path else 13)
        assert static.evaluate("document.body.scrollWidth<=innerWidth")
        if not path:
            static.click("#project-researchvault summary")
            assert static.is_visible("#project-researchvault details a")
        static.close()
    browser.close()
    print("Keyboard, menu, theme, projects, dialogs, mocked inquiry, galleries, motion, console and JS-off checks passed.")
