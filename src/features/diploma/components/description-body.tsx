import type { DescriptionBodyProps } from "@/features/diploma/types/diploma.d";

export const DescriptionBody = ({ title, description }: DescriptionBodyProps) => (
    <div className="absolute inset-x-2.5 bottom-2.5 bg-blue-600/75 p-4 font-mono text-white backdrop-blur-sm transition-colors duration-500 group-hover:bg-blue-600/75">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-1 max-h-8 overflow-hidden text-xs transition-[max-height] duration-500 ease-in-out group-hover:max-h-80 group-focus-visible:max-h-80">
            {description}
        </p>
    </div>
);