import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="container py-16">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Get in Touch</p>
          <h1 className="mt-2 text-4xl font-bold">Contact Us</h1>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Name</label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required maxLength={100} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Email</label>
                <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required maxLength={255} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Phone</label>
                <Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Message</label>
                <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} maxLength={1000} />
              </div>
              <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Send Message
              </Button>
            </form>
          </div>

          {/* Info + Map */}
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: MapPin, title: "Address", text: "742 Magnolia Avenue\nRidgeland, MS 39157" },
                { icon: Phone, title: "Phone", text: "(601) 555-0182" },
                { icon: Mail, title: "Email", text: "info@becucars.com" },
                { icon: Clock, title: "Hours", text: "Mon–Fri: 9AM–7PM\nSat: 10AM–5PM" },
              ].map((item) => (
                <Card key={item.title} className="border-0 shadow-md">
                  <CardContent className="flex items-start gap-3 p-4">
                    <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="whitespace-pre-line text-sm text-muted-foreground">{item.text}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="overflow-hidden rounded-lg border shadow-md">
              <iframe
                title="BECU Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53845.54492051!2d-90.1687!3d32.4284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86282b2f5cf3e1e7%3A0x8cad23c5e27c7b4a!2sRidgeland%2C%20MS!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
