import React, { useState } from 'react';
import Container from './Container';
import Control from './Control';
import './TransferList.css';   // 👈 import CSS

const TransferList = ({ initialItems }) => {

  const [leftItems, setLeftItems] = useState(initialItems);
  const [rightItems, setRightItems] = useState([]);

  const [selectedLeft, setSelectedLeft] = useState([]);
  const [selectedRight, setSelectedRight] = useState([]);

  const handleSelectedLeft = (id) => {
    setSelectedLeft(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleSelectedRight = (id) => {
    setSelectedRight(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const transferToRight = () => {
    setRightItems([...rightItems, ...leftItems.filter(i => selectedLeft.includes(i.id))]);
    setLeftItems(leftItems.filter(i => !selectedLeft.includes(i.id)));
    setSelectedLeft([]);
  };

  const transferToLeft = () => {
    setLeftItems([...leftItems, ...rightItems.filter(i => selectedRight.includes(i.id))]);
    setRightItems(rightItems.filter(i => !selectedRight.includes(i.id)));
    setSelectedRight([]);
  };

  return (
    <div className="transfer-container">
      <Container
        items={leftItems}
        selectedItems={selectedLeft}
        onSelect={handleSelectedLeft}
      />

      <Control
        transferToRight={transferToRight}
        transferToLeft={transferToLeft}
        disableLeft={!selectedLeft.length}
        disableRight={!selectedRight.length}
      />

      <Container
        items={rightItems}
        selectedItems={selectedRight}
        onSelect={handleSelectedRight}
      />
    </div>
  );
};

export default TransferList;
