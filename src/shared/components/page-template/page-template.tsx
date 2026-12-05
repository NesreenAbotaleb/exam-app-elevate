// relatives
import PageHeader from "../ui/layout/page-header";
// interface
import type { PageTemplateProps } from "@/shared/types/diplomas/page-template.d";


const PageTemplate = ({
    Header,
    subHeader,
    children,
    className = "",
}: PageTemplateProps) => {
    return (
        <section className="w-full h-fit flex flex-col gap-4 p-6">
            {/* header (icon + title) */}
            <PageHeader {...Header} />

            {/* Optional sub-header (Questions / Answers pages) */}
            {subHeader}

            {/* Page content */}
            <div className={`w-full ${className}`}>{children}</div>
        </section>
    );
};

export default PageTemplate;