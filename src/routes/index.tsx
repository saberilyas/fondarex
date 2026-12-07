import { createFileRoute } from "@tanstack/react-router";
import FondarexApp from "@/components/FondarexApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FONDAREX — Terrassement, Démolition, Maçonnerie & Béton armé" },
      {
        name: "description",
        content:
          "Entreprise de gros œuvre : terrassement, démolition sans explosifs, maçonnerie et béton armé. Devis gratuit sous 48 h.",
      },
    ],
  }),
  component: FondarexApp,
});
