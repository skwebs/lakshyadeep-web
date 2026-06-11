"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  discipline: z.string().min(1, { message: "Please select a discipline." }),
  message: z.string().optional(),
});

export function EnquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      discipline: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // In a real scenario, this would send an email or save to a spreadsheet
    setIsSubmitted(true);
    form.reset();
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl bg-primary/5 p-8 text-center border border-primary/10">
        <CheckCircle2 className="mb-4 h-12 w-12 text-primary" />
        <h3 className="mb-2 font-display text-xl font-bold text-primary">Thank You!</h3>
        <p className="text-foreground/70">
          Your enquiry has been received. Our team will contact you shortly.
        </p>
        <Button 
          variant="link" 
          onClick={() => setIsSubmitted(false)}
          className="mt-4 text-primary"
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-background p-8 shadow-sm border border-accent/10">
      <h3 className="mb-6 font-display text-xl font-bold text-primary">Admission Enquiry</h3>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="Enter your name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone Number</FormLabel>
                <FormControl>
                  <Input placeholder="+91 00000 00000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="discipline"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Interested Discipline</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="vocal">Vocal Music</SelectItem>
                    <SelectItem value="harmonium">Harmonium</SelectItem>
                    <SelectItem value="tabla">Tabla</SelectItem>
                    <SelectItem value="keyboard">Keyboard</SelectItem>
                    <SelectItem value="guitar">Guitar</SelectItem>
                    <SelectItem value="dance">Dance (Kathak/Folk/Classical)</SelectItem>
                    <SelectItem value="art">Fine Arts (Drawing/Painting/Sketching)</SelectItem>
                    <SelectItem value="degree">Academic Degree Courses (B.A./M.A.)</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message (Optional)</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Tell us about your interest" 
                    className="resize-none" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-primary">Submit Enquiry</Button>
        </form>
      </Form>
    </div>
  );
}
