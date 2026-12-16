"use client";
import React from "react";
import Link from "next/link";

const Footer: React.FC = () => {
    return (
        <footer className="py-4 mt-10">
            <div className="container mx-auto text-center">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} Asif Ahsan. All rights reserved.
                </p>
                <p className="text-xs mt-1 space-x-3">
                    <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
                    <span aria-hidden="true">&middot;</span>
                    <Link href="/terms-and-conditions" className="hover:underline">Terms &amp; Conditions</Link>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
