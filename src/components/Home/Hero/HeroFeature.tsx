import React from "react";
import Image from "next/image";

const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "Livraison gratuite",
    description: "au dessus de 20.000 FCFA",
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "Retours 1 & 1",
    description: "Annulation après 1 jour",
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "100% sécurisés",
    description: "Paiements sécurisés",
  },
  {
    img: "/images/icons/icon-04.svg",
    title: "Support 24h/24 et 7j/7",
    description: "N'importe où et n'importe quand",
  },
];

const HeroFeature = () => {
  return (
    <div className="max-w-[1060px] w-full mx-auto px-4 sm:px-8 xl:px-0">
      <div className="flex flex-wrap items-center gap-7.5 xl:gap-12.5 mt-10">
        {featureData.map((item, key) => (
          <div className="flex items-center gap-4" key={key}>
            <Image src={item.img} alt="icons" width={40} height={41} />

            <div>
              <h3 className="font-medium text-lg text-dark">{item.title}</h3>
              <p className="text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroFeature;
