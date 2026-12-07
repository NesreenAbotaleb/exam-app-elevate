
import Image from "next/image";
import Link from "next/link";
import type { Diploma } from "../api/get-diplomas";
import { DescriptionBody } from "./description-body";
import { GraduationCap } from "lucide-react";

type Props = {
    id: string;
    title: string;
    description: string;
    image?: string | null;
    priority?: boolean;
};
const slugify = (text: string) =>
    text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");


export function DiplomaCard({id, title, description, image, priority = false }: Props) {
    const src = image?.trim() || null;

    return (
       <Link
        href={{ pathname: `/diplomas/${slugify(title)}/exams`, query: { id } }}
        className="group relative block aspect-3/4 overflow-hidden bg-muted"
    >
            {src ? (
                <Image
                    src={src}
                    alt={title}
                    fill
                    priority={priority}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                />
            ) : (
                <div className="flex size-full items-center justify-center bg-muted">
                    <GraduationCap className="size-10 text-muted-foreground" />
                </div>
            )}
      
       <DescriptionBody title={title} description={description} />
    </Link>
  );
}
