"use client";
import CottonBro from "@/app/Image/cottonbro.jpg";
import Cristian from "@/app/Image/cristiantorres-torres.jpg";
import Julian from "@/app/Image/julian-ruiz.jpg";
import RonLach from "@/app/Image/ron-lach.jpg";
import Torres from "@/app/Image/ron-lach2.jpg";
import Image from "next/image";

export default function CardAffter() {
    const dataCard = [
        { id: 1, image: CottonBro, nameImage: "CottonBro" },
        { id: 2, image: Cristian, nameImage: "Cristian" },
        { id: 3, image: Julian, nameImage: "Julian" },
        { id: 4, image: RonLach, nameImage: "RonLach" },
        { id: 5, image: Torres, nameImage: "Torres" },
    ]
    return (
        <section className="w-full h-screen relative flex justify-center items-center gap-5 flex-wrap">
            {dataCard.map((data, i) => {
                return (
                    <div key={i} className="flex flex-col">
                        <div className="w-65 h-65">
                            <Image src={data.image} alt={data.nameImage} className="w-full h-full object-cover rounded-2xl cursor-pointer" />
                        </div>
                        <p className="text-center mt-5 text-2xl uppercase">{data.nameImage}</p>
                    </div>
                )
            })}
        </section>
    );
}