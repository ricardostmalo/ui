// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest"
import { animateIn, animateOut } from "../src/foundation/motion/presence"

afterEach(() => {
  document.body.replaceChildren()
})

test("animateOut finishes without throwing when Element.prototype.getAnimations is absent", () => {
  const el = document.createElement("div")
  document.body.appendChild(el)
  expect("getAnimations" in el).toBe(false)

  const done = vi.fn()
  animateOut(el, done)

  expect(done).toHaveBeenCalledTimes(1)
  expect(el.hasAttribute("data-ending-style")).toBe(false)
})

test("animateIn finishes without throwing when Element.prototype.getAnimations is absent", async () => {
  vi.useFakeTimers()
  try {
    const el = document.createElement("div")
    document.body.appendChild(el)

    const done = vi.fn()
    animateIn(el, done)
    await vi.runAllTimersAsync()

    expect(done).toHaveBeenCalledTimes(1)
    expect(el.hasAttribute("data-starting-style")).toBe(false)
  } finally {
    vi.useRealTimers()
  }
})
