import React from 'react';
const Control = ({
  transferToRight,
  transferToLeft,
  disableLeft,
  disableRight
}) => {
  return (
    <div>
      <button onClick={transferToRight} disabled={disableLeft}>
        Swipe To Right 
      </button>

      <button onClick={transferToLeft} disabled={disableRight}>
         Swipe To Left 
      </button>
    </div>
  );
};

export default Control;
