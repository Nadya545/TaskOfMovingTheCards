import React from "react";
import Card from "./Card";

const CardsContainer = ({ cards, selectedIds, setSelectedIds, handleMove }) => {
  return (
    <div className="CardsContainer">
      {cards.map((cardData, index) => (
        <Card
          indexCard={index}
          handleMove={handleMove}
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
