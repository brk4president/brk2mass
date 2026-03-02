"use client"

import { useMemo, useState } from "react"

type Meal = { id: string; name: string; kcal: number }

export default function Home() {
  const target = 3000

  const [meals, setMeals] = useState<Meal[]>([])
  const [name, setName] = useState("")
  const [kcal, setKcal] = useState("")

  const calories = useMemo(
    () => meals.reduce((sum, m) => sum + m.kcal, 0),
    [meals]
  )

  const percent = useMemo(() => {
    const p = Math.round((calories / target) * 100)
    return Math.max(0, Math.min(100, p))
  }, [calories])

  function addMeal() {
    const trimmed = name.trim()
    const n = Number(kcal)

    if (!trimmed) return alert("Mets un nom de repas (ex: Pâtes).")
    if (!Number.isFinite(n) || n <= 0) return alert("Mets des kcal valides (ex: 700).")

    setMeals((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: trimmed, kcal: Math.round(n) },
    ])
    setName("")
    setKcal("")
  }

  function removeMeal(id: string) {
    setMeals((prev) => prev.filter((m) => m.id !== id))
  }

  function resetAll() {
    setMeals([])
    setName("")
    setKcal("")
  }

  return (
    <main style={{ padding: 40, color: "white", background: "black", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 40 }}>BRK2MASS 💪</h1>

      <p>Objectif : 72kg</p>
      <p>Objectif calories : {target} kcal</p>

      <h2 style={{ marginTop: 20 }}>Total : {calories} kcal</h2>
      <p style={{ marginTop: 6 }}>Progression : {percent}%</p>

      <div style={{ marginTop: 10, width: 360, height: 10, borderRadius: 999, background: "#222", overflow: "hidden" }}>
        <div style={{ width: `${percent}%`, height: "100%", background: "white" }} />
      </div>

      <div style={{ marginTop: 20, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Repas (ex: Pâtes)"
          style={{ padding: 10, borderRadius: 8, border: "1px solid #333", background: "#111", color: "white" }}
        />
        <input
          value={kcal}
          onChange={(e) => setKcal(e.target.value)}
          placeholder="kcal (ex: 700)"
          inputMode="numeric"
          style={{ padding: 10, width: 140, borderRadius: 8, border: "1px solid #333", background: "#111", color: "white" }}
        />
        <button onClick={addMeal} style={{ padding: 10 }}>
          Ajouter
        </button>
        <button onClick={resetAll} style={{ padding: 10 }}>
          Reset
        </button>
      </div>

      <div style={{ marginTop: 20, maxWidth: 520 }}>
        {meals.length === 0 ? (
          <p style={{ color: "#aaa" }}>Aucun repas ajouté pour l’instant.</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
            {meals.map((m) => (
              <li
                key={m.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: 12,
                  border: "1px solid #222",
                  borderRadius: 10,
                  background: "#0d0d0d",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>{m.name}</div>
                  <div style={{ color: "#bbb" }}>{m.kcal} kcal</div>
                </div>
                <button onClick={() => removeMeal(m.id)} style={{ padding: "8px 10px" }}>
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}