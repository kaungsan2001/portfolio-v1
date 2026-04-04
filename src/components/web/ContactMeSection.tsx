import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
const ContactMeSection = () => {
  const form = useRef(null);
  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAIL_JS_SERVICE_ID,
        import.meta.env.VITE_EMAIL_JS_TEMPLATE_ID,
        form.current as unknown as HTMLFormElement,
        {
          publicKey: import.meta.env.VITE_EMAIL_JS_PUBLIC_KEY,
        },
      )
      .then(
        () => {
          toast.success("Email sent successfully");
          (form.current as unknown as HTMLFormElement)?.reset();
        },
        () => {
          toast.error("Failed to send email");
        },
      );
  };
  return (
    <section className="pt-20" id="contact">
      <h2 className="text-2xl font-bold">Contact Me</h2>
      <form action="" onSubmit={sendEmail} ref={form}>
        <div className="mt-5 space-y-5">
          <Input type="text" placeholder="Your Name" name="name" />
          <Input type="email" placeholder="Your Email" name="email" />
          <Textarea placeholder="Your Message" name="message" />
          <Button type="submit">Send</Button>
        </div>
      </form>
    </section>
  );
};

export default ContactMeSection;
