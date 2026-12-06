import { Progress } from "@/shared/components/ui/progress";

type Props = { title: string; total: number , slug: string};

const ResultProgress = ({ title, total, slug }: Props) => (
    <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-500">
            <span className="font-mono">{slug} - {title}</span>
            <span className="text-muted-foreground">
                Question <b className="text-blue-600">{total}</b> of {total}
            </span>
        </div>
        <Progress
            value={100}
            className="h-3 rounded-none bg-muted **:data-[slot=progress-indicator]:bg-blue-600"
        />
    </div>
);

export default ResultProgress;