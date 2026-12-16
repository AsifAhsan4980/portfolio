import React from "react";

export default function TermsContent() {
    return (
        <main className="relative min-h-screen px-4 py-16 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#469D89]/6 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#469D89]/50" />
                    <span className="text-[10px] font-mono text-[#469D89]/60 tracking-[0.3em] uppercase">Legal</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold mb-2">
                    Terms &amp; <span className="gradient-text">Conditions</span>
                </h1>
                <p className="text-sm text-muted-foreground mb-10">Last updated: December 2026</p>

                <div className="space-y-8 text-sm leading-relaxed text-foreground/80">
                    <section>
                        <p>
                            These terms cover asifahsan.com and the personal software tools and applications
                            built by Asif Ahsan that reference this page (including developer app
                            registrations such as &quot;Viral Clipper&quot;).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">Use of this site</h2>
                        <p>
                            Content on this site (articles, project write-ups, games) is provided for
                            informational and personal use. You may not republish or redistribute it
                            without permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">Personal tools and apps</h2>
                        <p>
                            Tools such as Viral Clipper are personal, independently-developed utilities
                            provided as-is, without warranty of any kind. They are intended for the
                            developer&apos;s own personal use and are not offered as a commercial product
                            or service to the public. You are responsible for complying with the terms of
                            service of any third-party platform (YouTube, Facebook, Instagram, TikTok, etc.)
                            that a tool connects to on your behalf.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">No liability</h2>
                        <p>
                            Asif Ahsan is not liable for any damages or losses arising from the use of this
                            site or any associated personal tool, to the fullest extent permitted by law.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">Contact</h2>
                        <p>
                            Questions about these terms can be sent to{" "}
                            <a href="mailto:asifahsan727@gmail.com" className="text-[#469D89] hover:underline">
                                asifahsan727@gmail.com
                            </a>.
                        </p>
                    </section>
                </div>
            </div>
        </main>
    );
}
