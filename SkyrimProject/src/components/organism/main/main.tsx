import type { ReactNode } from "react";

type MainProps = {
    children: ReactNode;
}

export const Main = ({children}: MainProps) => {
    return(
       <div>{children}</div>
    )
}