import React from "react";

const Item = ({ item, selectedIds, setSelectedIds }) => {
  const isSelected = selectedIds.includes(item.id);

  const handleCheckbox = () => {
    if (isSelected /*товар выбран*/) {
      const filterSelectedIds = selectedIds.filter((id) => {
        return id !== item.id;
      });
      setSelectedIds(filterSelectedIds);
    } else {
      setSelectedIds([...selectedIds, item.id]);
    }
  };
  return (
    <div className="item">
      <label className="checkbox">
        <input type="checkbox" onChange={handleCheckbox} checked={isSelected} />
        <span className="checkmark">
          {item.id}.{item.title}
        </span>
      </label>
    </div>
  );
};

export default Item;
