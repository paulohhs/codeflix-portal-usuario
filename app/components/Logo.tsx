"use client";
import Image from "next/image";

export const Logo = () => (
    <Image
        src="/logo.svg"
        alt="logo"
        width={120}
        height={120}
        className="cursor-pointer" />
);
