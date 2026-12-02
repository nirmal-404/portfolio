import React from 'react'
import { Download, Linkedin, Mail, MapPin, Phone, Send, Loader } from "lucide-react"
import { siFacebook, siGithub, siMedium } from 'simple-icons'
import { cn } from '@/lib/utils'
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import emailjs from '@emailjs/browser';
import { ENV_VARS } from '../config/envConfig';

const ContactSection = ({ isDialog = false }) => {

    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.target;
        const data = {
            name: form.name.value,
            email: form.email.value,
            phone: form.email.phone,
            message: form.message.value,
        };

        const serviceID = ENV_VARS.EMAILJS_SERVICE_ID;
        const toYouTemplateID = ENV_VARS.EMAILJS_TO_YOU_TEMPLATE_ID; // This one sends the user's message to YOU
        const autoReplyTemplateID = ENV_VARS.EMAILJS_AUTO_REPLY_TEMPLATE_ID; // This is the auto-reply to the user
        const publicKey = ENV_VARS.EMAILJS_PUBLIC_KEY;

        // First, send message to YOU
        emailjs
            .send(serviceID, toYouTemplateID, data, publicKey)
            .then(() => {
                // Then, send auto-reply to USER
                return emailjs.send(serviceID, autoReplyTemplateID, data, publicKey);
            })
            .then(() => {
                toast({
                    title: "Message sent!",
                    description: "Thanks for your message. I'll respond asap.",
                });
                form.reset();
            })
            .catch((err) => {
                toast({
                    title: "Error",
                    description: "Failed to send message. Try again later.",
                    variant: "destructive",
                });
                console.error(err);
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };



    return (
        <section id={isDialog ? "contact-modal" : "contact"} className="py-24 px-4 relative">
            <div className="container mx-auto max-w-6xl">
                <div className={isDialog ? "text-center mb-10" : "text-left mb-12"}>
                    <p className="section-kicker">Let&apos;s Work Together</p>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <p className={cn("text-muted-foreground mt-3 max-w-2xl text-sm sm:text-base", isDialog && "mx-auto")}>
                        Have a project, business system, or cloud architecture in mind? Feel free to reach out — I&apos;m always open to discussing new opportunities.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start text-left">
                    {/* Contact information */}
                    <div className="glass-panel p-7 sm:p-8 space-y-7">
                        <h3 className="text-2xl font-bold tracking-tight text-foreground">
                            Contact Information
                        </h3>

                        <div className="space-y-5">
                            <div className="flex items-start space-x-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-foreground">Email</h4>
                                    <a
                                        href="mailto:nirmalperera2509@gmail.com"
                                        className='text-sm text-muted-foreground hover:text-primary transition-colors'
                                    >
                                        nirmalperera2509@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-foreground">Phone</h4>
                                    <a
                                        href="tel:+94758908057"
                                        className='text-sm text-muted-foreground hover:text-primary transition-colors'
                                    >
                                        + (94) 75 890-8057
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-foreground">Location</h4>
                                    <p className='text-sm text-muted-foreground'>
                                        Gampaha, Western Province, Sri Lanka
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-2">
                            <a
                                href="/contact.vcf"
                                download="Nirmal_Perera.vcf"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#08C5EE]/45 bg-[#08C5EE]/12 font-semibold text-primary text-sm transition-all duration-300 hover:bg-[#08C5EE]/22 hover:border-[#08C5EE]"
                            >
                                <Download size={16} />
                                <span>Save Contact</span>
                            </a>
                        </div>

                        <div className='pt-5 border-t border-[#0875F5]/20'>
                            <h4 className='text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground mb-4'>
                                Connect with me
                            </h4>
                            <div className="flex flex-wrap gap-3">
                                <a href='https://web.facebook.com/manusha.perera.526/about' target='_blank' rel='noreferrer' className='flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground hover:border-[#08C5EE]/60 hover:text-primary transition-all' aria-label='Facebook'>
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" role="img" aria-hidden="true">
                                        <path d={siFacebook.path} />
                                    </svg>
                                </a>
                                <a href='https://www.linkedin.com/in/nirmal-perera-65446b252/' target='_blank' rel='noreferrer' className='flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground hover:border-[#08C5EE]/60 hover:text-primary transition-all' aria-label='LinkedIn'>
                                    <Linkedin className="h-4 w-4" />
                                </a>
                                <a href='https://github.com/nirmal-404' target='_blank' rel='noreferrer' className='flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground hover:border-[#08C5EE]/60 hover:text-primary transition-all' aria-label='GitHub'>
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" role="img" aria-hidden="true">
                                        <path d={siGithub.path} />
                                    </svg>
                                </a>
                                <a href='https://medium.com/@nirmalperera2509' target='_blank' rel='noreferrer' className='flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground hover:border-[#08C5EE]/60 hover:text-primary transition-all' aria-label='Medium'>
                                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" role="img" aria-hidden="true">
                                        <path d={siMedium.path} />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact form */}
                    <div className='gradient-border p-7 sm:p-8'>
                        <h3 className="text-2xl font-bold tracking-tight text-foreground mb-6">
                            Send a Message
                        </h3>

                        <form className='space-y-5' onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="name" className='block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2'>Your name</label>
                                <input type="text" id="name" name='name' required className='w-full px-4 py-3 rounded-xl border border-[#0875F5]/25 bg-background/70 text-foreground placeholder:text-muted-foreground/60 focus:outline-hidden focus:border-[#08C5EE] focus:ring-2 focus:ring-[#08C5EE]/25 transition-all' placeholder='John Doe' />
                            </div>

                            <div>
                                <label htmlFor="email" className='block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2'>Your email</label>
                                <input type="email" id="email" name='email' required className='w-full px-4 py-3 rounded-xl border border-[#0875F5]/25 bg-background/70 text-foreground placeholder:text-muted-foreground/60 focus:outline-hidden focus:border-[#08C5EE] focus:ring-2 focus:ring-[#08C5EE]/25 transition-all' placeholder='johndoe@gmail.com' />
                            </div>

                            <div>
                                <label htmlFor="phone" className='block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2'>Your phone</label>
                                <input type="phone" id="phone" name='phone' className='w-full px-4 py-3 rounded-xl border border-[#0875F5]/25 bg-background/70 text-foreground placeholder:text-muted-foreground/60 focus:outline-hidden focus:border-[#08C5EE] focus:ring-2 focus:ring-[#08C5EE]/25 transition-all' placeholder='+94 7X XXX XXXX' />
                            </div>

                            <div>
                                <label htmlFor="message" className='block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2'>Your message</label>
                                <textarea type="text" id="message" name='message' rows={4} required className='w-full px-4 py-3 rounded-xl border border-[#0875F5]/25 bg-background/70 text-foreground placeholder:text-muted-foreground/60 focus:outline-hidden focus:border-[#08C5EE] focus:ring-2 focus:ring-[#08C5EE]/25 resize-none transition-all' placeholder="Hello Nirmal, I'd like to discuss a project..." />
                            </div>

                            <button type='submit'
                                disabled={isSubmitting}
                                className={cn("cosmic-button w-full flex items-center justify-center gap-2")}>
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {isSubmitting ? <Loader size={16} className="animate-spin" /> : <Send size={16} />}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection
