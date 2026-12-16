import React from "react";

export default function PrivacyPolicyContent() {
    return (
        <main className="relative min-h-screen px-4 py-16 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#469D89]/6 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#469D89]/50" />
                    <span className="text-[10px] font-mono text-[#469D89]/60 tracking-[0.3em] uppercase">Legal</span>
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold mb-2">
                    Privacy <span className="gradient-text">Policy</span>
                </h1>
                <p className="text-sm text-muted-foreground mb-10">Last updated: December 2026</p>

                <div className="space-y-8 text-sm leading-relaxed text-foreground/80">
                    <section>
                        <p>
                            This Privacy Policy covers asifahsan.com and the personal software tools and
                            applications built by Asif Ahsan that reference this page (including developer
                            app registrations such as &quot;Viral Clipper&quot;).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">This website</h2>
                        <p>
                            This site uses standard, privacy-respecting analytics (Vercel Analytics and
                            Firebase Analytics) to understand aggregate traffic, such as which pages are
                            visited and roughly where visitors are located. This data is not sold or shared
                            with third parties beyond those analytics providers. The contact form collects
                            the name, email address, and message you choose to submit, used only to respond
                            to you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">Personal tools and apps (e.g. Viral Clipper)</h2>
                        <p>
                            Some developer apps registered under this domain are local, personal-use tools
                            that run entirely on the developer&apos;s own computer. These tools:
                        </p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                            <li>Do not transmit any personal data to asifahsan.com or any server operated by Asif Ahsan.</li>
                            <li>Store any API keys or access tokens you provide locally on your own device, not in the cloud.</li>
                            <li>Only communicate directly with the third-party platform APIs (e.g. YouTube, Facebook, Instagram, TikTok) you explicitly connect, using credentials you supply yourself.</li>
                            <li>Do not share, sell, or otherwise distribute any data to third parties beyond the platform you asked the tool to interact with.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">Changes to this policy</h2>
                        <p>
                            This policy may be updated from time to time. Material changes will be reflected
                            by the &quot;Last updated&quot; date above.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-foreground mb-2">Contact</h2>
                        <p>
                            Questions about this policy can be sent to{" "}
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
