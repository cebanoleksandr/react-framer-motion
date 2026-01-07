import type { FC, ReactNode } from "react";
import Header from "./Header";

interface IProps {
  children: ReactNode;
}

const MainLayout: FC<IProps> = ({ children }) => {
  return (
    <div>
      <Header />

      {children}
    </div>
  );
};

export default MainLayout;
