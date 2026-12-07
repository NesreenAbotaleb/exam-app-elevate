import DonutChart from "./donut-chart";

type Props = { correct: number; wrong: number; total: number };

const ResultChart = ({ correct, wrong, total }: Props) => (
    <div className="flex flex-col items-center justify-center gap-6 border border-blue-100 bg-blue-50 p-6">
        <DonutChart correct={correct} total={total} />
        <ul className="space-y-1 font-mono text-xs">
            <li className="flex items-center gap-2">
                <span className="size-3 bg-emerald-500" /> Correct: {correct}
            </li>
            <li className="flex items-center gap-2">
                <span className="size-3 bg-red-500" /> Incorrect: {wrong}
            </li>
        </ul>
    </div>
);

export default ResultChart;