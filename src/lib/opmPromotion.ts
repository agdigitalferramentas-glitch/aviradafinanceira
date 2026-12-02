export const opmPromotion = {
  coupon: "NATALDANIU",
  validUntil: { day: 31, month: 12, hour: 23, minute: 59 },
} as const;

export const opmCheckoutUrl = `https://pay.kiwify.com.br/Obco7Sa?coupon=${opmPromotion.coupon}`;

const { day, month, hour, minute } = opmPromotion.validUntil;
export const opmCouponValidity = `${day}/${month} às ${hour}h${minute}`;