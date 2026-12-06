import Link from "next/link";
import { FolderSearch, RotateCcw } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

type Props = { slug: string };

const ResultActions = ({ slug }: Props) => (
    <div className="flex gap-4 pt-4">
        <Button
            variant="secondary"
            className="h-11.5 flex-1 bg-gray-200 text-sm font-normal text-gray-800 hover:bg-gray-300"
            render={<Link href={`/diplomas/${slug}`} />}
            nativeButton={false}
        >
            <RotateCcw /> Restart
        </Button>
        <Button
            className="h-11.5 flex-1 bg-blue-600 text-sm font-normal text-white hover:bg-blue-700"
            render={<Link href="/diplomas" />}
            nativeButton={false}
        >
            <FolderSearch /> Explore
        </Button>
    </div>
);

export default ResultActions;