import React from "react";
import Item from "./Item";
const Card = ({
  cardData,
  selectedIds,
  setSelectedIds,
  handleMove,
  indexCard,
}) => {
  return (
    <div className="card">
      <button
        className="btn-here"
        onClick={() => handleMove(indexCard)}
        disabled={selectedIds.length === 0}
      >
        Переместить сюда
      </button>
      {cardData.items.map((item) => (
        <Item
          item={item}
          key={item.id}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
        />
      ))}
    </div>
  );
};

export default Card;
