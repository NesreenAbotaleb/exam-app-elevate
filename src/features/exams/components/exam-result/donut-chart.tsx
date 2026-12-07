type Props = { correct: number; total: number };

const R = 40;
const CIRCUMFERENCE = 2 * Math.PI * R;

const DonutChart = ({ correct, total }: Props) => {
    const correctLength = total ? (correct / total) * CIRCUMFERENCE : 0;

    return (
        <svg viewBox="0 0 100 100" className="size-36 -rotate-90">
            {/* red base, green arc on top */}
            <circle cx="50" cy="50" r={R} fill="none" strokeWidth="14" className="stroke-red-500" />
            <circle
                cx="50"
                cy="50"
                r={R}
                fill="none"
                strokeWidth="14"
                className="stroke-emerald-500"
                strokeDasharray={`${correctLength} ${CIRCUMFERENCE}`}
            />
        </svg>
    );
};

export default DonutChart;