import Image from "next/image";
import Link from "next/link";
import type { Diploma } from "../api/get-diplomas";
import { DescriptionBody } from "./description-body";

const slugify = (text: string) =>
    text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");

export const DiplomaCard = ({ id, title, description, image }: Diploma) => (
    <Link
        href={{ pathname: `/diplomas/${slugify(title)}/exams`, query: { id } }}
        className="group relative block aspect-3/4 overflow-hidden bg-muted"
    >
        <Image src={image} alt={title} fill unoptimized className="object-cover" />
        <DescriptionBody title={title} description={description} />
    </Link>
);