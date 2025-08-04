"use client";

import type React from "react";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Link from "next/link";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error";
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Set loading state
    setStatus({ type: "loading", message: "Sending message..." });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        });
        // Reset form
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }

    // Clear status after 5 seconds
    setTimeout(() => {
      setStatus({ type: "idle", message: "" });
    }, 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's connect and discuss opportunities or collaborations
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Send me a message</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Input
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={status.type === "loading"}
                      />
                    </div>
                    <div>
                      <Input
                        name="email"
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={status.type === "loading"}
                      />
                    </div>
                    <div>
                      <Textarea
                        name="message"
                        placeholder="Your Message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        required
                        disabled={status.type === "loading"}
                      />
                    </div>

                    {/* Status Alert */}
                    {status.type !== "idle" && (
                      <Alert
                        className={
                          status.type === "success"
                            ? "border-green-500 bg-green-50 dark:bg-green-950"
                            : status.type === "error"
                            ? "border-red-500 bg-red-50 dark:bg-red-950"
                            : "border-blue-500 bg-blue-50 dark:bg-blue-950"
                        }
                      >
                        {status.type === "success" && (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        )}
                        {status.type === "error" && (
                          <AlertCircle className="h-4 w-4 text-red-600" />
                        )}
                        {status.type === "loading" && (
                          <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                        )}
                        <AlertDescription
                          className={
                            status.type === "success"
                              ? "text-green-800 dark:text-green-200"
                              : status.type === "error"
                              ? "text-red-800 dark:text-red-200"
                              : "text-blue-800 dark:text-blue-200"
                          }
                        >
                          {status.message}
                        </AlertDescription>
                      </Alert>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={status.type === "loading"}
                    >
                      {status.type === "loading" ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Let's connect!</h3>
                  <p className="text-muted-foreground mb-6">
                    I'm always open to discussing new opportunities, interesting
                    projects, or just having a chat about technology and
                    software development.
                  </p>

                  <div className="space-y-4">
                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Link
                        href="mailto:kumarmanojmanjhi2406@gmail.com"
                        className="flex items-center p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                      >
                        <Mail className="h-5 w-5 text-blue-500 mr-3" />
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-sm text-muted-foreground">
                            kumarmanojmanjhi2406@gmail.com
                          </p>
                        </div>
                      </Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Link
                        href="https://github.com/Manoj-Kr24"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                      >
                        <Github className="h-5 w-5 text-blue-500 mr-3" />
                        <div>
                          <p className="font-medium">GitHub</p>
                          <p className="text-sm text-muted-foreground">
                            @Manoj-Kr24
                          </p>
                        </div>
                      </Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Link
                        href="https://www.linkedin.com/in/manoj-kumar-79a682259/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                      >
                        <Linkedin className="h-5 w-5 text-blue-500 mr-3" />
                        <div>
                          <p className="font-medium">LinkedIn</p>
                          <p className="text-sm text-muted-foreground">
                            Manoj Kumar
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
