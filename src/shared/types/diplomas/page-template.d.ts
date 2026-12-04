
import type { ReactNode } from "react";

export type PageHeaderProps = {
  icon: ReactNode;
  title: string;
  backButton?: boolean;
};
export interface PageTemplateProps {
    Header: PageHeaderProps;
    subHeader?: ReactNode;
    children: ReactNode;
    className?: string;
}