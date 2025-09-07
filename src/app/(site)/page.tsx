import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hevel Store | Meilleure boutique en ligne pour les produits électroniques de qualité",
  description: "Découvrez Hevel Store, votre destination en ligne pour les produits électroniques de qualité. Profitez d'une expérience d'achat exceptionnelle avec une large sélection de produits, des offres exclusives et un service client dédié.",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
