import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateInquiry } from "@/hooks/use-data";
import { insertInquirySchema, type InquiryInput } from "@shared/schema";
import { Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export function ContactForm() {
  const { toast } = useToast();
  const mutation = useCreateInquiry();

  const form = useForm<InquiryInput>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      projectBrief: "",
    },
  });

  const onSubmit = (data: InquiryInput) => {
    mutation.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message sent!",
          description: "We'll get back to you within 24 hours.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Error",
          description: error.message,
        });
      },
    });
  };

  return (
    <motion.form
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
    >
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground ml-1">Name</label>
        <input
          {...form.register("name")}
          className="w-full px-6 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          placeholder="John Doe"
        />
        {form.formState.errors.name && (
          <p className="text-red-500 text-xs ml-1">{form.formState.errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground ml-1">Email</label>
        <input
          {...form.register("email")}
          type="email"
          className="w-full px-6 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          placeholder="john@company.com"
        />
        {form.formState.errors.email && (
          <p className="text-red-500 text-xs ml-1">{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground ml-1">Tell us about your project</label>
        <textarea
          {...form.register("projectBrief")}
          className="w-full px-6 py-4 rounded-xl bg-black/20 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all min-h-[150px] resize-none"
          placeholder="We need a rebranding for our startup..."
        />
        {form.formState.errors.projectBrief && (
          <p className="text-red-500 text-xs ml-1">{form.formState.errors.projectBrief.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full py-4 rounded-xl font-bold bg-white text-black hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
      >
        {mutation.isPending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message
            <Send className="w-5 h-5" />
          </>
        )}
      </button>
    </motion.form>
  );
}
