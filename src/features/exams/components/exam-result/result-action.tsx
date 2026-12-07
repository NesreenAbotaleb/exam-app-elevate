import Link from "next/link";
import { FolderSearch, RotateCcw } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { startExam } from "../../actions/start-exam.action";

type Props = { slug: string , id: string};

const ResultActions = ({ slug, id }: Props) => (
    <div className="flex gap-4 pt-4">
        <form action={startExam.bind(null, slug, id)} className="h-11.5 flex-1 bg-gray-200 text-sm font-normal text-gray-800 hover:bg-gray-300">
        <Button
            variant="secondary"
            className="h-full w-full bg-gray-200 text-sm font-normal text-gray-800 hover:bg-gray-300 text-center"
            nativeButton={false}
            type="submit"
        >
            <RotateCcw /> Restart
        </Button>
        </form>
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