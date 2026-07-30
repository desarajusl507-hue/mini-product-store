"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please provide a valid email"),
  message: z.string().min(10, "Please share a few more details"),
});

type ContactFormData = z.infer<typeof schema>;

export function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({ resolver: zodResolver(schema) });

  const onSubmit = (values: ContactFormData) => {
    setSubmitted(true);
    reset();
    console.info(values);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Contact details</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Reach out for product advice, order questions, or general support.
        </p>
        <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
          <p>hello@electrohub.example</p>
          <p>+1 (555) 010-3232</p>
          <p>88 Market Street, San Francisco, CA</p>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Send us a message</h2>
        <div className="mt-6 space-y-4">
          <Input label="Name" {...register("name")} error={errors.name?.message} />
          <Input label="Email" type="email" {...register("email")} error={errors.email?.message} />
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <span>Message</span>
            <textarea
              {...register("message")}
              className="min-h-32 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 shadow-sm outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            {errors.message ? <span className="text-sm text-rose-600">{errors.message.message}</span> : null}
          </label>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="submit" variant="primary">Send message</Button>
          {submitted ? <span className="text-sm font-medium text-emerald-600">Thanks! Your inquiry is on the way.</span> : null}
        </div>
      </form>
    </div>
  );
}
