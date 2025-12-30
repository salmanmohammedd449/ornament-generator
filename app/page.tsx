"use client"

import { useState, useEffect } from "react"

export default function Page() {
  const [prompt, setPrompt] = useState("")
  const [image, setImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const enrichPrompt = (text: string) => {
    setPrompt((prev) =>
      prev ? `${prev}, ${text}` : text
    )
  }

  const BASE_PROMPT = `
      You are a world-class luxury ornament and jewelry designer.
      Design elegant, high-end jewelry suitable for premium brands.
      Focus on craftsmanship, gemstone clarity, gold texture, symmetry,
      and photorealistic studio-quality presentation.
      `


  const generate = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    setImage(null)

    try {
      const puter = (window as any).puter

      if (!puter) {
        alert("Puter not loaded yet")
        setLoading(false)
        return
      }

      const finalPrompt = `
      ${BASE_PROMPT}

      User request:
      ${prompt}

      Style:
      ultra-detailed, photorealistic jewelry,
      studio lighting, luxury brand aesthetic,
      8K resolution, cinematic lighting
    `

      const img = await puter.ai.txt2img({
        prompt: finalPrompt,
        model: "gpt-image-1",
      })

      setImage(img.src)
    } catch (error) {
      console.error(error)
      alert("Failed to generate design")
    } finally {
      setLoading(false)
    }
  }



  return (
    <main className="min-h-screen text-white flex justify-center
      bg-gradient-to-br from-[#0b0f1a] via-[#111827] to-[#020617]
      relative overflow-hidden">
      <div className="max-w-5xl w-full p-10">

        {/* Header */}
        <header className="mb-10">
          <h1 className="text-5xl font-bold text-luxury mb-3">
            Ornament Design Studio
          </h1>
          <p className="text-slate-300 text-lg">
            Describe your dream jewelry — our AI brings it to life
          </p>
        </header>

        {/* Prompt Box */}
        <div className="bg-slate-900 rounded-2xl p-6 shadow-xl border border-slate-700">
          <label className="block text-sm text-slate-400 mb-2">
            Design Prompt
          </label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. A luxurious handcrafted gold necklace with an opal pendant, vintage royal style, studio lighting"
            className="w-full h-32 p-4 rounded-xl bg-slate-800 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-luxury"
          />

          {/* Prompt Helpers */}
          <div className="flex flex-wrap gap-3 mt-4">
            {[
              "luxury gold",
              "vintage royal",
              "bridal jewelry",
              "minimal modern",
              "diamond accents",
            ].map((tag) => (
              <button
                key={tag}
                onClick={() => enrichPrompt(tag)}
                className="px-4 py-1.5 rounded-full text-sm bg-slate-800 hover:bg-luxury hover:text-black transition"
              >
                + {tag}
              </button>
            ))}
          </div>

          {/* Generate Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={generate}
              disabled={loading}
              className="
                bg-gradient-to-r from-[#f5d58c] to-[#c9a24d]
                text-black px-10 py-3 rounded-xl font-semibold
                shadow-lg shadow-yellow-500/40
                hover:shadow-yellow-500/70
                hover:scale-[1.03]
                transition-all duration-300
              "
            >
              {loading ? "Designing..." : "Generate Design"}
            </button>


          </div>
        </div>

        {/* Result */}
        {image && (
          <section className="mt-14">
            <h2 className="text-2xl font-semibold mb-4">
              Generated Design
            </h2>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700">
              <img
                src={image}
                alt="Generated ornament"
                className="rounded-xl shadow-2xl mx-auto"
              />

              <p className="mt-4 text-slate-400 text-sm">
                Prompt used:
              </p>
              <p className="text-slate-300 italic mt-1">
                “{prompt}”
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
