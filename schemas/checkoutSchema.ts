import { z } from "zod";

export const checkoutSchema = z.object({
  firstName: z.string().min(3, "نام باید حداقل ۳ حرف باشد"),

  lastName: z.string().min(3, "نام خانوادگی باید حداقل ۳ حرف باشد"),

  email: z.string().email("ایمیل معتبر نیست"),

  phone: z.string().min(11, "شماره تماس معتبر نیست"),

  address: z.string().min(5, "آدرس کوتاه است"),

  city: z.string().min(2, "نام شهر را وارد کنید"),

  country: z.string().min(2, "نام کشور را وارد کنید"),

  zipCode: z.string().min(5, "کدپستی معتبر نیست"),
});
