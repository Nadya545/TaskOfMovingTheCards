import { useState } from "react";
import "./App.css";
import CardsContainer from "./container_with_cards/CardsContainer";

function App() {
  const initialCards = [
    {
      items: [
        { id: 1, title: "Товар 1" },
        { id: 2, title: "Товар 2" },
        { id: 3, title: "Товар 3" },
        { id: 4, title: "Товар 4" },
        { id: 5, title: "Товар 5" },
        { id: 6, title: "Товар 6" },
      ],
    },
    {
      items: [
        { id: 7, title: "Товар 7" },
        { id: 8, title: "Товар 8" },
        { id: 9, title: "Товар 9" },
        { id: 10, title: "Товар 10" },
        { id: 11, title: "Товар 11" },
      ],
    },
  ];

  const [selectedIds, setSelectedIds] = useState([]);
  const [cards, setCards] = useState(initialCards);

  const getMoveForId = (selectedIds, targetCardIndex, cards) => {
    /*1)СОБИРАЮ ТОВАРЫ В itemsToMove для перемещения*/

    const itemsToMove = [];
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];

      /* card = {
    items: [
      {id: 1, title: "Товар 1"},
      {id: 2, title: "Товар 2"}
    ]
  },*/

      for (let j = 0; j < card.items.length; j++) {
        if (selectedIds.includes(card.items[j].id)) {
          itemsToMove.push(card.items[j]);
        }
      }
    }

    if (itemsToMove.length === 0) {
      return cards.map((card) => {
        return {
          ...card,
          items: [...card.items],
        };
      });
    }

    /*УДАЛЯЮ ВЫБРАННЫЕ ТОВАРЫ ИЗ копии карточек
  т.е. создаю карточки без этих товаров*/
    const newCards = cards.map((card) => {
      return {
        ...card,
        items: card.items.filter((item) => {
          if (selectedIds.includes(item.id)) {
            return false;
          }
          return true;
        }),
      };
    });

    if (targetCardIndex >= newCards.length) {
      newCards.push({
        items: [...itemsToMove],
      });
      return newCards;
    }

    const addItemToMoveInNewCards = newCards.map((card, index) => {
      if (index === targetCardIndex) {
        return {
          ...card,
          items: [...card.items, ...itemsToMove],
        };
      }
      return card;
    });
    return addItemToMoveInNewCards;
  };

  const handleMove = (index) => {
    if (index === targetCardIndex) {
      const newCards = getMoveForId(selectedIds, targetCardIndex, cards);
      setCards(newCards);
    }
  };

  return (
    <div className="App">
      <CardsContainer
        setSelectedIds={setSelectedIds}
        selectedIds={selectedIds}
        cards={cards}
      />
    </div>
  );
}

export default App;
