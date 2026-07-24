"use client";

import { FormProvider, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import { checkoutSchema } from "@/schemas/checkoutSchema";

import FormInput from "@/app/components/ui/FormInput";
import FormTextarea from "../components/ui/Textarea";

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const form = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),

    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      country: "",
      zipCode: "",
    },
  });

  function onSubmit(data: CheckoutForm) {
    console.log(data);
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5 max-w-2xl"
        >
          <FormInput<CheckoutForm>
            name="firstName"
            label="First Name"
            placeholder="Enter your first name"
          />

          <FormInput<CheckoutForm>
            name="lastName"
            label="Last Name"
            placeholder="Enter your last name"
          />

          <FormInput<CheckoutForm>
            name="email"
            label="Email"
            type="email"
            placeholder="Enter your email"
          />

          <FormInput<CheckoutForm>
            name="phone"
            label="Phone"
            placeholder="Enter your phone"
          />

          <FormTextarea<CheckoutForm>
            name="address"
            label="Address"
            placeholder="Enter your address"
          />

          <FormInput<CheckoutForm>
            name="city"
            label="City"
            placeholder="Enter your city"
          />

          <FormInput<CheckoutForm>
            name="country"
            label="Country"
            placeholder="Enter your country"
          />

          <FormInput<CheckoutForm>
            name="zipCode"
            label="ZIP Code"
            placeholder="Enter your zip code"
          />

          <button
            type="submit"
            className="
            bg-black 
            text-white 
            rounded 
            p-3 
            w-full
            "
          >
            Place Order
          </button>
        </form>
      </FormProvider>
    </main>
  );
}
