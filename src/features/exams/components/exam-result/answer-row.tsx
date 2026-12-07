import { cn } from "cn";

type Props = {
    text: string;
    variant: "correct" | "wrong";
    selected?: boolean;
};

const AnswerRow = ({ text, variant, selected = false }: Props) => {
    const isWrong = variant === "wrong";

    return (
        <div
            className={cn(
                "flex items-center gap-3 px-4 py-3 font-mono text-xs",
                isWrong ? "bg-red-50" : "bg-emerald-50"
            )}
        >
            <span
                className={cn(
                    "flex size-3.5 items-center justify-center rounded-full border",
                    isWrong ? "border-red-500" : "border-emerald-500"
                )}
            >
                {(isWrong || selected) && (
                    <span
                        className={cn(
                            "size-1.5 rounded-full",
                            isWrong ? "bg-red-500" : "bg-emerald-500"
                        )}
                    />
                )}
            </span>
            {text}
        </div>
    );
};

export default AnswerRow;