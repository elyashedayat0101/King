export const fa = (value: number | string) => String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
export const money = (value: number) => `${fa(value.toLocaleString("en-US"))} تومان`;
export const today = "۱۴۰۴/۰۹/۲۴";
