export default function Goals() {
  const goals = [
    "Study aerospace or aeronautical engineering at a top-tier program",
    "Deepen hands-on experience with flight control systems and embedded electronics",
    "Continue building AI tools with real-world accessibility or sustainability impact",
    "Grow leadership experience through MUN, robotics, and STEAM teams",
  ]; // PLACEHOLDER: refine wording to your voice

  return (
    <section id="goals" className="mx-auto max-w-3xl px-6 py-24">
      <h2 className="mb-6 text-2xl font-semibold">Goals</h2>
      <ul className="space-y-3 text-neutral-400">
        {goals.map((g) => (
          <li key={g} className="border-l-2 border-amber-500 pl-4">
            {g}
          </li>
        ))}
      </ul>
    </section>
  );
}
