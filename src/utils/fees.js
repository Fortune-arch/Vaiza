export const FEE_CEILINGS = {
  "Single room": 1000,
  Studio: 1500,
  "1-2 bed": 2000,
  "3+ bed": 3000,
  Duplex: 4000,
  Commercial: 5000,
};

export const MAX_INSPECTION_FEE = 5000;

export const feeCeiling = (propertyType) =>
  FEE_CEILINGS[propertyType] || MAX_INSPECTION_FEE;

export const formatFee = (n) => "₦" + Number(n).toLocaleString("en-NG");