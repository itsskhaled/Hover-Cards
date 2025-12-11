"use client";
import CottonBro from "@/app/Image/cottonbro.jpg";
import Cristian from "@/app/Image/cristiantorres-torres.jpg";
import Julian from "@/app/Image/julian-ruiz.jpg";
import RonLach from "@/app/Image/ron-lach.jpg";
import Torres from "@/app/Image/ron-lach2.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import Image from "next/image";
import { useRef } from "react";


gsap.registerPlugin(useGSAP, SplitText);
export default function () {
    const dataCard = [
        { id: 1, image: CottonBro, nameImage: "CottonBro" },
        { id: 2, image: Cristian, nameImage: "Cristian" },
        { id: 3, image: Julian, nameImage: "Julian" },
        { id: 4, image: RonLach, nameImage: "RonLach" },
        { id: 5, image: Torres, nameImage: "Torres" },
    ];

    const imageRef = useRef([]);
    const NameImageRef = useRef([]);
    useGSAP(() => {
        const image = imageRef.current;
        image.forEach((el, i) => {
            if (!el) return;
            el.addEventListener("mouseenter", () => {
                gsap.set(NameImageRef.current[i], { opacity: 0 });
                gsap.to(NameImageRef.current[i], { opacity: 1 });
                gsap.set(imageRef.current[i], { y: 0 })
                gsap.to(imageRef.current[i], { y: -10 })
            })
            el.addEventListener("mouseleave", () => {
                gsap.to(NameImageRef.current[i], { opacity: 0 });
                gsap.to(imageRef.current[i], { y: 0 })
            })
        })
    })
    return (
        <section className="w-full h-[80vh] relative flex justify-center items-center gap-5">
            {dataCard.map((data, i) => {
                return (
                    <div>
                        <div key={i} className="flex flex-col">
                            <div ref={(el) => imageRef.current[i] = el} className="w-65 h-65">
                                <Image src={data.image} alt={data.nameImage} className="w-full h-full object-cover rounded-2xl cursor-pointer" />
                            </div>
                        </div>
                    </div>
                )
            })}
            {dataCard.map((name, i) => {
                return (
                    <div key={i} className="absolute bottom-10">
                        <p ref={(el) => NameImageRef.current[i] = el} className="text-center mt-5 text-8xl uppercase opacity-0">{name.nameImage}</p>
                    </div>
                )
            })}
        </section>
    );
}