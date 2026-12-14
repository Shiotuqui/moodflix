---
name: agent-handoffs
description: How work moves between MoodFlix agents through the orchestrator - waves, parallel launches, hand-off notes and peer reviews.
---
# Hand-offs

1. Every hand-off goes through Kai (orchestrator). An expert finishes with a **hand-off note**:
   `DONE: … | FILES: … | NEEDS: <agent> to … | DECISIONS FOR HUMAN: …`
2. Kai groups tasks into waves; everything in a wave runs in parallel.
3. Two experts never edit the same file in the same wave.
4. Reviews: Ines reviews security-relevant work, Wren reviews UI, Rowan reviews structure, Quinn tests everything.
5. Kai logs the waves and hand-offs in `docs/build-report.md`.
