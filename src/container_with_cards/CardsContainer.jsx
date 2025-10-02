import React from "react";
import Card from "./Card";

const CardsContainer = ({ cards, selectedIds, setSelectedIds }) => {
  return (
    <div className="CardsContainer">
      {cards.map((cardData, index) => (
        <Card
          key={index}
          cardData={cardData}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
        />
      ))}
    </div>
  );
};

export default CardsContainer;
